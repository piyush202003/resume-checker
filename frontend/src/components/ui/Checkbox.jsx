import { Check } from "lucide-react";

export function Checkbox({ checked, onChange, className, label }){
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={()=>onChange(!checked)}
            className={`inline-flex items-center gap-2 select-none focus-visible:outline-none ${className}`}
        >
            <span
                className={`size-4 rounded-md border flex items-center justify-center transition-colors ${
                    checked ? 'bg-accent border-transparent text-white' : 'bg-surface border-border text-transparent'
                }`}
            >
                <Check size={11} strokeWidth={3} />
            </span>

            {label && (
                <span className="text-xs text-ink-muted">{label}</span>
            )}
        </button>
    )
}