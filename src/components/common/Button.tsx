import * as React from "react"
import clsx from "clsx"

// primary = navy, accent = orange call-to-action (navy text), outlineLight = for dark/blue sections
type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'outlineLight' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

const getButtonStyles = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) => {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-semibold transition-colors cursor-pointer focus-visible:ring-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    accent: "bg-accent text-primary font-bold hover:bg-accent-dark",
    secondary: "bg-white text-primary border border-border hover:border-primary hover:bg-primary-50",
    outline: "bg-white border-2 border-primary text-primary hover:bg-primary-50",
    outlineLight: "bg-transparent border-2 border-white/70 text-white hover:bg-white/10",
    ghost: "hover:bg-primary-50 text-dark",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  return clsx(baseStyles, variants[variant], sizes[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    // If we wanted to use asChild we'd need @radix-ui/react-slot, but user didn't install it.
    // So we just render a regular button. If they need a link, they can wrap it or we just use className directly on Links.
    return (
      <button
        className={getButtonStyles(variant, size, className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
