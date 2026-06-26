'use client'

import { cn } from '@/lib/utils'
import { forwardRef, cloneElement, isValidElement } from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild, children, ...props }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
      {
        'bg-primary text-white hover:bg-emerald-700 shadow-sm hover:shadow-md':
          variant === 'primary',
        'bg-secondary text-white hover:bg-emerald-600': variant === 'secondary',
        'bg-accent text-white hover:bg-amber-700 shadow-sm': variant === 'accent',
        'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white':
          variant === 'outline',
        'text-primary hover:bg-emerald-50': variant === 'ghost',
      },
      {
        'h-9 px-4 text-sm': size === 'sm',
        'h-11 px-6 text-base': size === 'md',
        'h-13 px-8 text-lg': size === 'lg',
        'h-14 px-10 text-lg': size === 'xl',
      },
      className
    )

    if (asChild && isValidElement(children)) {
      return cloneElement(children as React.ReactElement<{ className?: string }>, {
        className: cn(baseClasses, (children.props as { className?: string })?.className),
      })
    }

    return (
      <button ref={ref} className={baseClasses} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps }
