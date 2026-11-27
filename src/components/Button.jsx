import { forwardRef } from 'react'
import { ArrowRight } from 'lucide-react'

const variantStyles = {
  primary:
    'btn btn-primary',
  outline:
    'btn btn-outline',
  ghost:
    'btn btn-ghost',
  navy:
    'btn bg-navy text-white hover:bg-navy-light',
}

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

const Button = forwardRef(
  ({ children, variant = 'primary', size = 'lg', className = '', showIcon = false, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-250 focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
        {showIcon && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button