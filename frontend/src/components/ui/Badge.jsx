import { cva } from "class-variance-authority";

const badgeVariants = cva(
    "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-tight tabular",
    {
        variants: {
            tone: {
                natural: 'bg-surface-2 text-ink-muted border border-border',
                accent: 'bg-accent-soft text-accent-strong',
                success: 'bg-accent-soft text-success',
                warning: 'bg-[#FBF1E2] text-warning',
                danger: 'bg-[#F8E3E0] text-danger',
                ink: 'bg-ink text-bg',
            },
        }, defaultVariants: { tone: 'neutral'}
    }
)

export function Badge({ className, tone, ...props }){
    return <span className={`${badgeVariants({ tone })} ${className}`} {...props}></span>
}

export { badgeVariants }