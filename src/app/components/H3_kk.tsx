import React from 'react'

type Props = {
    children?: React.ReactNode
    className?: string
}

export default function H3_kk({ children, className}: Props) {
  return (
    <h3 className={`text-2xl font-bold ${className}`}>{children}</h3>
  )
}