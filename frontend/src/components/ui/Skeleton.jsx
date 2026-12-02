export function Skeleton({ className, ...props }){
    return (
        <div
            className={`animate-pulse bg-surface-2 ${className}`}
            {...props}
        ></div>
    )
}