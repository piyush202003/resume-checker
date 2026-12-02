import { cva } from "class-variance-authority";
import { forwardRef } from "react";

const cardVariants = cva(
  "bg-surface border border-border shadow-card transition-all duration-300",
  {
    variants: {
      variant: {
        default: "hover:shadow-hover",
        accent:
          "bg-accent-hero text-white border-transparent bg-[image:linear-gradient(135deg,var(--accent-hero-2)_0%,var(--accent-hero)_55%,var(--accent-hero)_100%)]",
        flat: "",
      },
      radius: {
        md: "rounded-2xl",
        lg: "rounded-3xl",
      },
      padding: {
        none: "",
        sm: "p-4",
        md: "p-5",
        lg: "p-6",
      },
    },
    defaultVariants: { variant: "default", radius: "md", padding: "md" },
  }
)

export const Card = forwardRef(({ className, variant, radius, padding, ...props }, ref) =>(
    <div
        ref={ref}
        className={`${cardVariants({ variant, radius, padding })} ${className}`}
        {...props}
    ></div>
))

Card.displayName = 'Card'

export const CardHeader = ({ className, ...props })=>(
    <div
        className={`flex items-start justify-between gap-3 mb-4 ${className}`}
        {...props}
    ></div>
)

export const CardTitle = ({ className, ...props })=>(
    <h3
        className={`text-sm font-semibold text-ink tracking-tight ${className}`}
        {...props}
    ></h3>
)

export const CardDescription = ({ className, ...props })=>(
    <p
        className={`text-xs text-ink-muted ${className}`}
        {...props}
    ></p>
)

export const CardContent = ({ className, ...props })=>(
    <div className={`${className}`} {...props}></div>
)