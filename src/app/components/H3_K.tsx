import React from 'react'

type Props = {
    className?: string
    children?: React.ReactNode
}

export default function H3_K({ className, children}: Props) {
  return (
    <h3 className={className}>{children}</h3>
  )
}