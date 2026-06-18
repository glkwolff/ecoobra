import { useState, type ImgHTMLAttributes } from 'react'
import { ImageOff } from 'lucide-react'

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
}

// <img> que, se a URL falhar (ex.: Unsplash fora do ar / sem internet),
// troca por um placeholder neutro em vez de mostrar imagem quebrada.
export default function SafeImage({ src, alt, className, ...rest }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 text-gray-300 ${className ?? ''}`}
        aria-label={alt}
        role="img"
      >
        <ImageOff className="w-8 h-8" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
