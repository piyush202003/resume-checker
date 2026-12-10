export function VersionSwithcer({ versions, activeId, onChange }){
    if (!versions?.length) return null
    return (
        <div className="inline-flex items-center gap-1 bg-surface-2 border border-border p-1 rounded-full">
            {versions.map((v)=>(
                <button
                    key={v._id}
                    onClick={()=>onChange(v._id)}
                    className={`h-8 px-3 text-xs font-medium rounded-full transition-colors tabular
                        ${activeId === v._id
                            ? 'bg-surface text-ink shadow-card'
                            : 'text-ink-muted hover:text-ink cursor-pointer'
                        }`}
                > {v.label} </button>
            ))}
        </div>
    )
}