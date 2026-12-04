export function getMediaExtension(file: File): 'jpg' | 'png' | 'webp' {
  switch (file.type) {
    case 'image/jpeg':
      return 'jpg'
    case 'image/png':
      return 'png'
    case 'image/webp':
      return 'webp'
    default:
      throw new Error('Unsupported image type')
  }
}
