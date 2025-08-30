import React from 'react'

type Props = {
    className?: string
    children?: React.ReactNode
    age?: number
}

export default function H2Victor({ className, children , age}: Props) {
  return (
    <h2 className={className}>{children} <span>{age}</span></h2>
  )
}