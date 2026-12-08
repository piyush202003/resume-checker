import { useNavigate } from "react-router-dom";
import { useDeleteResume } from "../../hooks/useResumes";
import { Card } from "../ui/Card";
import { ChevronRight, FileText, Layers, Trash2 } from "lucide-react";
import { relativeTime } from "../../lib/utils";
import { Badge } from "../ui/Badge";

export function ResumeRow({ resume }) {
    const nav = useNavigate()
    const del = useDeleteResume()

    async function remove(e){
        e.stopPropagation()
        if(!confirm('Delete thhis resume and all its version?')) return 
        await del.mutateAsync(resume._id)
    }

    return (
        <Card
            onClick={()=>nav(`/resumes/${resume._id}`)}
            className='cursor-pointer flex items-center gap-4'
        >
            <div className="size-12 rounded-2xl bg-accent-soft text-accent-strong flex items-center justify-center shrink-0">
                <FileText size={18} />
            </div>

            <div className="flex-1 min-w-0">
                <div className="font-display text-base font-semibold truncate">
                    {resume.title}
                </div>
                <div className="text-xs text-ink-muted mt-0.5">
                    Updated {relativeTime(resume.updatedAt)}
                </div>
            </div>

            <Badge tone={'neutral'} className={'gap-1'}>
                <Layers size={11} />
                {resume.latestVersionNumber || 1} version{(resume.latestVersionNumber || 1) > 1 ? 's' : ''}
            </Badge>

            <button
                onClick={remove}
                disabled={del.isPending}
                className="size-9 rounded-full hover:bg-surface-2 flex items-center justify-center text-ink-muted hover:text-danger transition-colors"
                title="Delete"
            >
                <Trash2 size={15} />
            </button>

            <ChevronRight size={16} className="text-ink-muted" />
        </Card>
    )
}