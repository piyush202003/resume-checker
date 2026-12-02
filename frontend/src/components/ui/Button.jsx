import { cva } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer",
    {
        variants: {
            variant: {
                primary: 'bg-ink text-bg hover:opacity-90 active:scale-[0.98]',
                accent: 'bg-accent text-white hover:bg-accent-strong active:scale-[0.98]',
                outline: 'bg-surface border border-border text-ink hover:bg-surface-2',
                ghost: 'bg-transparent text-ink hover:bg-surface-2',
                soft: 'bg-accent-soft text-accent-strong hover:bg-accent-soft/80',
            },
            size: {
                sm: 'h-8 px-3 text-xs rounded-full',
                md: 'h-10 px-4 text-sm rounded-full',
                lg: 'h-12 px-6 text-sm rounded-full',
                icon: 'size-10 rounded-full',
                iconSm: 'size-8 rounded-full',
            }
        },defaultVariants: { variant: 'primary', size: 'md'}
    }
)

export const Button = forwardRef(({ className, variant, size, ...props }, ref )=>(
    <button
        ref={ref}
        className={`${buttonVariants({ variant, size })} ${ className}`}
        {...props}
    ></button>
))
Button.displayName = 'Button'

export { buttonVariants }