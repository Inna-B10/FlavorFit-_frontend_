import { cookies } from 'next/headers'
import { del, put } from '@vercel/blob'
import { finalizeResponse } from '@/shared/lib/auth/route-proxy/finalizeResponse'
import { hasUnauthorizedError } from '@/shared/lib/auth/route-proxy/hasUnauthorizedError'
import { refreshAuth } from '@/shared/lib/auth/route-proxy/refreshAuth'
import { requestBackendGraphQL } from '@/shared/lib/auth/route-proxy/requestBackendGraphQL'
import { getMediaExtension } from '@/shared/lib/media/get-media-extension'
import { signUpload } from '@/shared/lib/media/sign-upload.helper'
import { validateImage } from '@/shared/lib/media/validate-image'

const ME_QUERY = `
  query Me {
    me: users_getMe {
      userId
      avatarUrl
      avatarBlobPath
    }
  }
`

const UPDATE_AVATAR_MUTATION = `
  mutation UpdateAvatar($data: UpdateAvatarInput!) {
    updateAvatar: users_updateAvatar(data: $data) {
      userId
      avatarUrl
      avatarBlobPath
    }
  }
`

async function deleteBlobSafely(pathname: string): Promise<void> {
  try {
    await del(pathname)
  } catch (error) {
    console.error('Failed to delete avatar blob', error)
  }
}

export async function POST(request: Request) {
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

    const formData = await request.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return Response.json({ message: 'Image file is required' }, { status: 400 })
    }

    const validation = await validateImage(file)

    if (!validation.ok) {
      return Response.json({ message: validation.message }, { status: 400 })
    }

    let refreshSetCookieHeader: string | null = null

    async function executeWithCookie(currentCookieHeader: string, file: File) {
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

      const meJson = JSON.parse(meText) as {
        data?: {
          me?: {
            userId: string
            avatarUrl?: string | null
            avatarBlobPath?: string | null
          } | null
        }
        errors?: Array<{ message?: string }>
      }

      const user = meJson?.data?.me

      if (!meRes.ok || meJson.errors?.length || !user?.userId) {
        return {
          ok: false,
          status: meRes.ok ? 502 : meRes.status,
          body: JSON.stringify({
            message: 'Failed to get current user'
          })
        }
      }

      const extension = getMediaExtension(file)
      const pathname = `avatars/${user.userId}/${Date.now()}-${crypto.randomUUID()}.${extension}`

      const blob = await put(pathname, file, {
        access: 'public',
        addRandomSuffix: false,
        contentType: file.type
      })
      const { expiresAt, uploadSignature } = signUpload({
        userId: user.userId,
        url: blob.url,
        pathname: blob.pathname
      })

      const updateRes = await requestBackendGraphQL({
        body: JSON.stringify({
          query: UPDATE_AVATAR_MUTATION,
          variables: {
            data: {
              avatarUrl: blob.url,
              avatarBlobPath: blob.pathname,
              expiresAt,
              uploadSignature
            }
          }
        }),
        cookie: currentCookieHeader,
        authorization,
        userAgent,
        xff,
        captchaToken
      })

      const updateText = await updateRes.text()

      if (updateRes.status === 401 || hasUnauthorizedError(updateText)) {
        await deleteBlobSafely(blob.pathname)

        return {
          ok: false,
          status: 401,
          body: JSON.stringify({ message: 'Unauthorized' })
        }
      }

      const updateJson = JSON.parse(updateText) as {
        data?: {
          updateAvatar?: {
            userId: string
            avatarUrl: string | null
            avatarBlobPath: string | null
          }
        }
        errors?: Array<{ message?: string }>
      }

      if (!updateRes.ok || updateJson.errors?.length || !updateJson.data?.updateAvatar) {
        return {
          ok: false,
          status: updateRes.ok ? 502 : updateRes.status,
          body: JSON.stringify({
            message: 'Failed to save avatar'
          })
        }
      }

      if (
        user.avatarBlobPath &&
        user.avatarBlobPath !== blob.pathname &&
        user.avatarBlobPath.startsWith(`avatars/${user.userId}/`)
      ) {
        await deleteBlobSafely(user.avatarBlobPath)
      }

      return {
        ok: true,
        status: 200,
        body: JSON.stringify({
          message: 'Avatar uploaded successfully',
          avatarUrl: blob.url,
          avatarBlobPath: blob.pathname,
          user: updateJson.data.updateAvatar
        })
      }
    }

    let result = await executeWithCookie(cookieHeader, file)

    if (!result.ok && result.status === 401) {
      const refresh = await refreshAuth(cookieHeader)

      refreshSetCookieHeader = refresh.refreshSetCookieHeader

      if (refresh.ok && refresh.refreshedCookieHeader) {
        result = await executeWithCookie(refresh.refreshedCookieHeader, file)
      }
    }

    return finalizeResponse({
      body: result.body,
      status: result.status,
      refreshSetCookieHeader,
      backendSetCookieHeader: null
    })
  } catch {
    return Response.json({ message: 'Avatar upload failed' }, { status: 500 })
  }
}
