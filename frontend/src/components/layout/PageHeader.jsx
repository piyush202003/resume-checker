export function PageHeader({ title, description, actions, className }){
    return (
        <div className={`flex items-end justify-between gap-4 mb-6 ${className}`}>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h2>
            {description && (
                <p className="text-sm text-ink-muted">{description}</p>
            )}
            {actions && <div className="shrink-0">{actions}</div>}
        </div>
    )
}