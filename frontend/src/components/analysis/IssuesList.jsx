import { AlertCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { AnimatePresence } from "motion/react";
import { motion } from "framer-motion";

const SEV_TONE = { low: "neutral", medium: "warning", high: "danger" };

function IssueItem({ issue }){
    const [ open, setOpen ] = useState(false)
    
    return (
        <button
            onClick={()=>setOpen((v)=>!v)}
            className="w-full text-left rounded-2xl bg-surface-2 hover:bg-surface-2/80 border border-border p-4 transition-colors cursor-pointer"
        >
            <div className="flex items-start gap-3">
                <div className="size-8 rounded-xl bg-surface flex items-center justify-center shrink-0 text-ink-muted">
                    <AlertCircle size={14} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                        <div className="font-medium text-sm text-ink">{issue.title}</div>
                        <div className="flex items-center gap-2 shrink-0">
                            <Badge tone={SEV_TONE[issue.severity] || 'neutral'}>
                                {issue.severity}
                            </Badge>
                            <ChevronDown
                                size={14}
                                className={`text-ink-muted transition-transform ${open && 'rotate-180'}`}
                            />
                        </div>
                    </div>

                    <AnimatePresence initial={false}>
                        {open && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1}}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                            >
                                <div className="text-xs text-ink-muted mt-2">
                                    {issue.explanation}
                                </div>
                                {issue.fix && (
                                    <div className="mt-2 text-xs rounded-xl bg-accent-soft text-accent-strong px-3 py-2">
                                        <strong className="font-semibold">Fix:</strong> {issue.fix}
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </button>
    )
}

export function IssuesList({ issues }){
    return (
        <Card>
            <CardHeader>
                <div>
                    <CardTitle className={'text-base'}>Top Issues</CardTitle>
                    <CardDescription className={'mt-1'}>
                        What to fix first, ranked by impact.
                    </CardDescription>
                </div>
                <Badge tone={'neutral'}> {issues.length} </Badge>
            </CardHeader>
            <div className="space-y-2">
                {issues.map(( issue, i)=>(
                    <IssueItem key={i} issue={issue} />
                ))}
            </div>
        </Card>
    )
}