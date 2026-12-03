import { useNavigate } from "react-router-dom";
import { Card } from "../ui/Card";
import { Avatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { BarChart, Calendar, Upload } from "lucide-react";

function memberSince(date){
    if(!date) return null
    const d = new Date(date)
    return d.toLocaleDateString(undefined, { month: 'short', year: 'numeric'})
}

export function ProfileCard({ user, stats }){
    const nav = useNavigate()
    const since = memberSince(user?.createdAt)

    return (
        <Card className='h-full flex flex-col items-center text-center'>
            <div className="relative">
                <Avatar name={user?.name} size={72} className={'ring-4'} />
                <span className="absolute -top-1 -right-1 size-5 rounded-full bg-accent ring-4 ring-surface flex items-center justify-center text-xs text-white font-bold">✓</span>
            </div>

            <div className="mt-3">
                <div className="font-display text-lg font-semibold tracking-tight text-ink">
                    {user?.name || 'Ravi Teja'}
                </div>
                <div className="text-xs text-ink-muted mt-0.5">
                    {user?.email || 'you@example.com'}
                </div>
                <Badge tone={'accent'} className={'mt-2'}>
                    Pro plan
                </Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full mt-5 pt-5 border-t border-border">
                {stats.map((s)=>(
                    <div key={s.label}>
                        <div className="text-xs uppercase tracking-wide text-ink-muted">
                            {s.label}
                        </div>
                        <div className="font-display tabular text-xl font-semibold mt-0.5 text-ink">
                            {s.value}
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick actions + member since */}
            <div className="mt-auto pt-3 w-full space-y-3">
                <div className="grid grid-cols-2 gap-2 w-full">
                    <Button variant='outline' size='sm' onClick={()=>nav('/resumes')} className='w-full'>
                        <Upload size={13} /> Upload
                    </Button>
                    <Button variant='outline' size='sm' onClick={()=>nav('/insights')} className='w-full'>
                        <BarChart size={13} /> Insights
                    </Button>
                </div>

                {since && (
                    <div className="flex items-center justify-center gap-1.5 text-xs text-ink-muted">
                        <Calendar size={10} />
                        Member since {since}
                    </div>
                )}
            </div>
        </Card>
    )
}