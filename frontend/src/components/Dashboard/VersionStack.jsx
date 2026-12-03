import { ArrowRight, ArrowUpRight, FileText, Minus, PenLine, TrendingDown, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { Fragment } from "react";
import { motion } from "motion/react";
import { Badge } from "../ui/Badge";

function deltaIcon(delta){
    if(delta > 0) return TrendingUp
    if(delta < 0) return TrendingDown
    return Minus
}

function VersionPill({ version, delta, isLatest }){
    const isUpload = (version.title || '').toLowerCase().includes('upload')
    const Icon = isUpload ? FileText : PenLine
    const DeltaIcon = deltaIcon(delta)

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`flex-1 min-w-30 rounded-2xl p-4 border transition-shadow ${
                isLatest ? 'bg-accent-soft border-accent/30 shadow-card' : 'bg-surface-2 border-border'
            }`}
        >
            <div className="flex items-center justify-between mb-3">
                <div
                    className={`size-7 rounded-xl flex items-center justify-center ${
                        isUpload ? 'bg-surface text-ink-muted' : 'bg-accent text-white'
                    }`}
                >
                    <Icon size={13} />
                </div>
                <Badge tone={isLatest ? 'ink' : 'neutral'}> {version.label} </Badge>
            </div>

            <div className="flex items-baseline gap-1">
                <span className="font-display tabular text-4xl font-semibold leading-none tracking-tight">
                    {version.score}
                </span>
                <span  className="text-xs text-ink-muted">/ 100</span>
            </div>

            <div className="text-xs uppercase tracking-wide text-ink-muted mt-1 font-semibold">
                {isUpload ? 'Upload' : 'Rewrite pass'}
            </div>

            {delta != null && (
                <div
                    className={`inline-flex items-center gap-1 mt-3 px-2 py-0.5 rounded-full text-xs font-semibold tabular ${
                        delta > 0 ? 'bg-accent-soft text-success' : delta < 0 ? 'bg-red-100 text-danger' : 'bg-surface text-ink-muted'
                    } ${
                        isLatest && delta > 0 && 'bg-white text-success'
                    }`}
                >
                    <DeltaIcon size={10} strokeWidth={2.5} />
                    {delta > 0 ? '+' : ''}
                    {delta}
                </div>
            )}
        </motion.div>
    )
}

export function VersionStack({ versions, resumeId, resumeTitle}){
    const nav = useNavigate()
    if(!versions?.length) return null

    const visible = versions.slice(-3)
    const latest = visible[visible.length-1]
    const first = visible[0]
    const totalDelta = (latest?.score || 0) - (first?.score || 0)
    const TotalDeltaIcon = deltaIcon(totalDelta)
    
    return (
        <Card className='h-full flex flex-col'>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Resume Versions</CardTitle>
                    <CardDescription className={'mt-1'}>Your iteration journey, scored</CardDescription>
                </div>

                <Button
                    variant='ghost'
                    size='sm'
                    onClick={()=>nav('/versions')}
                    className='-mr-2'
                >View all <ArrowUpRight size={14} /></Button>
            </CardHeader>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-5 items-stretch">
                {/* Version progression */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {visible.map((v, i)=>{
                        const prev = visible[i-1]
                        const delta = prev ? v.score - prev.score : null
                        const isLatest = v.id === latest.id
                        return (
                            <Fragment key={v.id}>
                                {i > 0 && (
                                    <ArrowRight size={14} className="text-ink-muted shrink-0" />
                                )}
                                <VersionPill version={v} delta={delta} isLatest={isLatest} />
                            </Fragment>
                        )
                    })}
                </div>
            </div>
        </Card>
    )
}