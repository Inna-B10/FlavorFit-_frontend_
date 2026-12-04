import { cookies } from 'next/headers'
import { del } from '@vercel/blob'
import { finalizeResponse } from '@/shared/lib/auth/route-proxy/finalizeResponse'
import { hasUnauthorizedError } from '@/shared/lib/auth/route-proxy/hasUnauthorizedError'
import { refreshAuth } from '@/shared/lib/auth/route-proxy/refreshAuth'
import { requestBackendGraphQL } from '@/shared/lib/auth/route-proxy/requestBackendGraphQL'

const ME_QUERY = `
  query Me {
    me: users_getMe {
      userId
      avatarUrl
      avatarBlobPath
    }
  }
`

const DELETE_AVATAR_MUTATION = `
  mutation DeleteAvatar {
    deleteAvatar: users_deleteAvatar 
  }
`

export async function DELETE(request: Request) {
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join('; ')

    const authorization = request.headers.get('authorization') ?? ''
    const userAgent = request.headers.get('user-agent') ?? ''
    const xff = request.headers.get('x-forwarded-for') ?? ''
    const captchaToken = request.headers.get('cf-turnstile-token') ?? ''

    let refreshSetCookieHeader: string | null = null

    async function executeWithCookie(currentCookieHeader: string) {
      const meRes = await requestBackendGraphQL({
        body: JSON.stringify({
          query: ME_QUERY
        }),
        cookie: currentCookieHeader,
        authorization,
        userAgent,
        xff,
        captchaToken
      })

      const meText = await meRes.text()

      if (meRes.status === 401 || hasUnauthorizedError(meText)) {
        return {
          ok: false,
          status: 401,
          body: JSON.stringify({ message: 'Unauthorized' })
        }
      }

      const meJson = JSON.parse(meText)
      const user = meJson?.data?.me

      if (!meRes.ok || meJson.errors?.length || !user?.userId) {
        return {
          ok: false,
          status: meRes.ok ? 502 : meRes.status,
          body: JSON.stringify({ message: 'Failed to get current user' })
        }
      }

      const deleteRes = await requestBackendGraphQL({
        body: JSON.stringify({
          query: DELETE_AVATAR_MUTATION
        }),
        cookie: currentCookieHeader,
        authorization,
        userAgent,
        xff,
        captchaToken
      })

      const deleteText = await deleteRes.text()

      if (deleteRes.status === 401 || hasUnauthorizedError(deleteText)) {
        return {
          ok: false,
          status: 401,
          body: JSON.stringify({ message: 'Unauthorized' })
        }
      }

      const deleteJson = JSON.parse(deleteText)

      if (!deleteRes.ok || deleteJson.errors?.length || deleteJson.data?.deleteAvatar !== true) {
        return {
          ok: false,
          status: deleteRes.ok ? 502 : deleteRes.status,
          body: JSON.stringify({
            message: 'Failed to delete avatar'
          })
        }
      }

      if (user.avatarBlobPath && user.avatarBlobPath.startsWith(`avatars/${user.userId}/`)) {
        try {
          await del(user.avatarBlobPath)
        } catch (error) {
          console.error('Failed to delete old avatar blob', error)
        }
      }

      return {
        ok: true,
        status: 200,
        body: JSON.stringify({
          message: 'Avatar deleted successfully'
        })
      }
    }

    let result = await executeWithCookie(cookieHeader)

    if (!result.ok && result.status === 401) {
      const refresh = await refreshAuth(cookieHeader)
      refreshSetCookieHeader = refresh.refreshSetCookieHeader

      if (refresh.ok && refresh.refreshedCookieHeader) {
        result = await executeWithCookie(refresh.refreshedCookieHeader)
      }
    }

    return finalizeResponse({
      body: result.body,
      status: result.status,
      refreshSetCookieHeader,
      backendSetCookieHeader: null
    })
  } catch {
    return Response.json({ message: 'Avatar delete failed' }, { status: 500 })
  }
}
