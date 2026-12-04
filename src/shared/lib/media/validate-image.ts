const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

type ImageValidationResult = { ok: true } | { ok: false; message: string }

export async function validateImage(
  file: File,
  maxSize: number = 2 * 1024 * 1024
): Promise<ImageValidationResult> {
  if (file.size === 0) {
    return {
      ok: false,
      message: 'Image file is empty'
    }
  }

  if (file.size > maxSize) {
    return {
      ok: false,
      message: 'Image file is too large'
    }
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      message: 'Unsupported image type'
    }
  }

  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer())

  if (!hasValidImageSignature(bytes, file.type)) {
    return {
      ok: false,
      message: 'Invalid image file signature'
    }
  }

  return { ok: true }
}

function hasValidImageSignature(bytes: Uint8Array, mimeType: string): boolean {
  switch (mimeType) {
    case 'image/jpeg':
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff

    case 'image/png':
      return [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every(
        (byte, index) => bytes[index] === byte
      )

    case 'image/webp':
      return (
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      )

    default:
      return false
  }
}
