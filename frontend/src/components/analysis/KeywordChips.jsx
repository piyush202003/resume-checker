import { Check, X } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card"

function Chip({ children, tone }){
    if(tone === 'present'){
        return (
            <span className="inline-flex items-center gap-1.5 h-7 pl-1.5 pr-3 rounded-full bg-accent-soft text-accent-strong text-xs font-semibold transition-transform hover:-translate-y-px">
                <span className="size-4 rounded-full bg-accent-strong text-white flex items-center justify-center">
                    <Check size={9} strokeWidth={3.5} />
                </span>
                {children}
            </span>
        )
    }

    return (
        <span className="inline-flex items-center gap-1.5 h-7 pl-1.5 pr-3 rounded-full bg-red-50 text-danger text-xs font-semibold transition-transform hover:-translate-y-px">
            <span className="size-4 rounded-full bg-danger text-white flex items-center justify-center">
                <X size={9} strokeWidth={3.5} />
            </span>
            {children}
        </span>
    )
}

function SectionHeader({ tone, label, count }){
    const isPresent = tone === 'present'

    return (
        <div className="flex items-center gap-2.5 mb-3">
            <span
                className={`${
                    isPresent
                        ? 'size-6 rounded-lg bg-accent-soft text-accent-strong flex items-center justify-center'
                        : 'size-6 rounded-lg bg-red-100 text-danger flex items-center justify-center'
                }`}
            >
                {isPresent ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
            </span>
            <div className="text-xs font-semibold text-ink">{label}</div>
            <div className="text-xs text-ink-muted tabular-nums">
                {count}
            </div>
            <div className="flex-1 h-px bg-border"></div>
        </div>
    )
}

export default function KeywordChips({ present= [], missing= [] }){
    const total = present.length + missing.length
    const pct = total ? Math.round((present.length/total)*100) : 0

    return (
        <Card>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Keywords</CardTitle>
                    <CardDescription className={'mt-1'}>What ATS sees vs what it expects</CardDescription>
                </div>
            </CardHeader>

            {/* Match-rate hero */}
            <div
                className="relative rounded-2xl border border-border p-5 mb-5 overflow-hidden"
                style={{ background: "linear-gradient(135deg, var(--accent-soft) 0%, var(--surface-2) 70%, var(--surface) 100%)",}}
            >
                {/* Decorative dashed sage arc, top right */}
                <svg
                    className="absolute -top-6 -right-6 pointer-events-none opacity-50"
                    width="140"
                    height="140"
                    viewBox="0 0 140 140"
                    aria-hidden
                >
                    <circle
                        cx="70"
                        cy="70"
                        r="60"
                        fill="none"
                        stroke="var(--accent)"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                        strokeDasharray="3 6"
                    />
                </svg>

                <div className="relative flex itesm-end justify-between gap-4">
                    <div>
                        <div className="text-xs uppercase tracking-wider font-semibold text-ink-muted">
                            Match rate
                        </div>
                        <div className="flex items-baseline gap-1.5 mt-1.5">
                            <span
                                className="font-display tabular-nums text-5xl font-semibold leading-none tracking-tight"
                                style={{
                                    backgroundImage: "linear-gradient(135deg, #B6CFC0 0%, var(--accent) 45%, var(--accent-strong) 100%)",
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    color: 'transparent',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {present.length}
                            </span>

                            <span className="text-ink-muted text-base font-medium tabular-nums">
                                / {total}
                            </span>

                            <span className="text-xs text-ink-muted ml-1">
                                keywords
                            </span>
                        </div>
                    </div>

                    <div className="text-right">
                        <div
                            className="font-display tabular-nums text-2xl font-semibold leading-none tracking-tight"
                            style={{
                                backgroundImage: "linear-gradient(135deg, var(--accent) 0%, var(--accent-strong) 100%)",
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                color: 'transparent',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            {pct}%
                        </div>

                        <div className="text-xs uppercase tracking-wider text-ink-muted mt-1">
                            coverage
                        </div>
                    </div>
                </div>

                <div className="relative mt-4 h-1.5 w-full rounded-full bg-surface/60 overflow-hidden">
                    <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out"
                        style={{
                            width: `${pct}%`,
                            background: "linear-gradient(90deg, var(--accent) 0%, var(--accent-strong) 100%)",
                        }}
                    ></div>
                </div>
            </div>

            {/* Present */}
            <div className="space-y-5">
                <div>
                    <SectionHeader tone='present' label='Present' count={present.length} />
                    {present.length ? (
                        <div className="flex flex-wrap gap-1.5">
                            {present.map((k)=>(
                                <Chip key={k} tone={'present'}>
                                    {k}
                                </Chip>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-ink-muted">None detected.</p>
                    )}
                </div>

                <div>
                    <SectionHeader tone={'missing'} label={'Missing'} count={missing.length} />
                    {missing.length ? (
                        <div className="flex flex-wrap gap-1.5">
                            {missing.map((k)=>(
                                <Chip key={k} tone={'missing'}>
                                    {k}
                                </Chip>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-ink-muted pl-8">
                            You&apos;re hitting the major keywords. Nice.
                        </p>
                    )}
                </div>
            </div>
        </Card>
    )
}