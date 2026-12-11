import { createHmac } from 'node:crypto'

type SignUploadParams = {
  userId: string
  url: string
  pathname: string
}

export function signUpload({ userId, url, pathname }: SignUploadParams) {
  const secret = process.env.MEDIA_UPLOAD_SECRET

  if (!secret) {
    throw new Error('MEDIA_UPLOAD_SECRET is not configured')
  }

  const expiresAt = Math.floor(Date.now() / 1000) + 300 // 5 min

  const payload = JSON.stringify(['avatar', userId, url, pathname, expiresAt])

  const uploadSignature = createHmac('sha256', secret).update(payload).digest('hex')

  return {
    expiresAt,
    uploadSignature
  }
}
