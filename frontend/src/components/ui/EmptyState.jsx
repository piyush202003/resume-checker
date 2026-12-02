import { Card } from "./Card";

export function EmptyState({ icon: Icon, title, description, action, className }){
    return (
        <Card className={`flex flex-col items-center text-center py-12 ${className}`}>
            {Icon && (
                <div className="size-14 md:size-12 rounded-4xl bg-accent-soft text-accent-strong flex items-center justify-center mb-3">
                    <Icon />
                </div>
            )}
            
            <div
                className="font-display text-lg font-semibold tracking-tight"
            >{title}</div>

            {description && (
                <p className="text-sm text-ink-muted mt-1 max-w-sm">{description}</p>
            )}

            {action && (
                <div className="mt-5">{action}</div>
            )}
        </Card>
    )
}