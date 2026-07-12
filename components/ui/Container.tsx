import React from 'react'

interface ContainerProps {
  as?: keyof React.JSX.IntrinsicElements
  size?: 'narrow' | 'default' | 'wide' | 'full'
  className?: string
  children: React.ReactNode
}

const SIZE_MAX: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow:  '780px',
  default: '1200px',
  wide:    '1320px',
  full:    '100%',
}

/**
 * Max-width content wrapper with consistent responsive horizontal padding.
 * Use anywhere we need a centered column.
 */
export default function Container({
  as: Tag = 'div',
  size = 'default',
  className = '',
  children,
}: ContainerProps) {
  const TagComponent = Tag as React.ElementType
  return (
    <TagComponent
      className={className}
      style={{
        width: '100%',
        maxWidth: SIZE_MAX[size],
        marginInline: 'auto',
        paddingInline: 'clamp(20px, 4vw, 48px)',
      }}
    >
      {children}
    </TagComponent>
  )
}
