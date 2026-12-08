import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts"
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card"

export function ScoreBreakdown({ breakdown }){
    if(!breakdown) return null
    const data = [
        { axis: "Keywords", v: breakdown.keywords, full: 25 },
        { axis: "Formatting", v: breakdown.formatting, full: 25 },
        { axis: "Impact", v: breakdown.impact, full: 25 },
        { axis: "Clarity", v: breakdown.clarity, full: 25 },
    ]

    return (
        <Card className='h-full'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Score Breakdown</CardTitle>
                    <CardDescription className={'mt-1'}>Each axis scored out of 25</CardDescription>
                </div>
            </CardHeader>

            <div className="h-56 -mx-2">
                <ResponsiveContainer>
                    <RadarChart data={data} outerRadius={'75%'}>
                        <PolarGrid stroke="var(--border)" />
                        <PolarAngleAxis dataKey={'axis'} tick={{ fontSize: 11, fill: 'var(--ink-muted)' }} />
                        <PolarRadiusAxis domain={[ 0, 25 ]} tick={false} axisLine={false} />
                        <Radar 
                            dataKey={'v'}
                            stroke="var(--accent)"
                            fill={'var(--accent)'}
                            fillOpacity={0.18}
                            strokeWidth={2}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-border">
                {data.map((d)=>(
                    <div key={d.axis} className="text-center">
                        <div className="text-xs uppercase tracking-wide text-ink-muted">
                            {d.axis}
                        </div>
                        <div className="font-display tabular text-lg font-semibold mt-0.5">
                            {d.v}
                            <span className="text-xs text-ink-muted font-normal ml-0.5">/25</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    )
}