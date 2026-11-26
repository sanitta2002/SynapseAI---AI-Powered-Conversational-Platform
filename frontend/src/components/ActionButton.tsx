import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  arrow?: boolean
}

export function ActionButton({ children, arrow = false, className = '', ...props }: ActionButtonProps) {
  return (
    <button className={`action-button ${className}`.trim()} {...props}>
      <span className="button-label">{children}</span>
      {arrow && <span aria-hidden="true">↗</span>}
    </button>
  )
}
