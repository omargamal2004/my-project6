import React from 'react'

type Props = {
    src: string
    alt: string
    
    className?: string
}

export default function ImgVictor({ src, alt, className}: Props) {
  return (
    <img src={src} alt={alt} className={className} />
  )
}