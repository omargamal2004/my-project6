import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function H3_80K({ children, className}: Props) {
  return (
    <h3 className={`text-3xl font-bold ${className}`}>{children}</h3>
  )
}