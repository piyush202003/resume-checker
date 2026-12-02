import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Badge } from "../ui/Badge"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card"

function CustomTooltip({ active, payload, label }){
    if(!active || !payload?.lenght) return null
    return (
        <div className="rounded-xl bg-surface border border-border shadow-hover px-3 py-2 text-xs">
            <div className="text-ink-muted">{label}</div>
            <div
                className="font-display tabular text-base font-semibold mt-0.5"
            >{payload[0].value}</div>
        </div>
    )
}

export function ScoreEvolutionChart({ data, currentScore, delta }){
    return (
        <Card className='h-full'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Score Evolution</CardTitle>
                    <CardDescription className={'mt-1'}>
                        How your ATS score trended across versions
                    </CardDescription>
                </div>
                <Badge tone={'success'} className={'gap-1'}>
                    <span className="size-1.5 rounded-full bg-success"></span>
                    On track
                </Badge>
            </CardHeader>

            <div className="flex items-end justify-between gap-6 mb-4">
                <div>
                    <div className="text-xs text-ink-muted">Current</div>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="font-display tabular text-4xl font-semibold tracking-tight text-ink">{currentScore}</span>
                        <span className="text-sm text-ink-muted">/ 100</span>
                    </div>
                </div>

                <div className="text-right">
                    <div className="text-xs text-ink-muted">Change vs V1</div>
                    <Badge tone={delta >= 0 ? 'success' : 'danger'} className={'mt-1'}>
                        {delta >= 0 ? 'success' : 'danger'}
                        {delta} pts
                    </Badge>
                </div>
            </div>

            <div className="h-45 -mx-2">
                <ResponsiveContainer width={'100%'} height={'100%'}>
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0}}>
                        <defs>
                            <linearGradient id="scoreFill" x1={'0'} y1={'0'} x2={'0'} y2={'1'}>
                                <stop offset={'0%'} stopColor="var(--accent)" stopOpacity={0.25}></stop>
                                <stop offset={'100%'} stopColor="var(--accent)" stopOpacity={0}></stop>
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray={'3 4'} />
                        <XAxis 
                            dataKey={'label'}
                            tick={{ fontSize: 11, fill: 'var(--ink-muted)'}}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            domain={[ 0, 100 ]}
                            tick={{ fontSize: 11, fill: 'var(--ink-muted)'}}
                            axisLine={false}
                            tickLine={false}
                            width={28}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area 
                            type={'monotone'}
                            dataKey={'score'}
                            stroke="var(--accent)"
                            strokeWidth={2.5}
                            fill={'url(#scoreFill)'}
                            dot={{ r: 4, stroke: 'var(--accent)', fill: 'var(--surface)', strokeWidth: 2 }}
                            activeDot={{ r: 6 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    )
}