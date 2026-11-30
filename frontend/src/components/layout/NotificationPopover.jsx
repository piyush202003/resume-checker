import { Bell, HistoryIcon, PenLine, Sparkles, Upload } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useHistory } from "../../hooks/useAnalytics"
import { useEffect, useMemo, useRef, useState } from "react"
import { IconButton } from "../ui/IconButton"
import { AnimatePresence, motion } from "motion/react"
import { relativeTime } from "../../lib/utils"

const ICONS = {
  upload: Upload,
  analyze: Sparkles,
  rewrite: PenLine,
}

const ICON_TONE = {
  upload: "bg-surface-2 text-ink-muted",
  analyze: "bg-accent-soft text-accent-strong",
  rewrite: "bg-[#FBEFD9] text-warning",
}

const LAST_SEEN_KEY = "arr-notif-last-seen"
const MAX_ITEMS = 10

function readLastSeen(){
    if(typeof window === 'undefined') return 0
    const raw = localStorage.getItem(LAST_SEEN_KEY)
    return raw ? Number(raw) || 0 : 0
}

export function NotificationsPopover(){
    const navigate = useNavigate()
    const { data } = useHistory()
    const events = (data?.events || []).slice( 0, MAX_ITEMS )

    const [ open, setOpen ]= useState(false)
    const [ lastSeen, setLastSeen ] = useState(readLastSeen)
    const rootRef = useRef(null)

    const unreadCount = useMemo(()=>{
        if(!events.length) return 0
        return events.filter((e)=> new Date(e.at).getTime() > lastSeen).length
    },[events, lastSeen])

    useEffect(()=>{
        if(!open) return 
        function onClick(e){
            if(!rootRef.current?.contains(e.target)) setOpen(false)
        }
        function onKey(e){
            if(e.key === 'Escape') setOpen(false)
        }
        window.addEventListener( 'mousedown', onClick )
        window.addEventListener( 'keydown', onKey )

        return () =>{
            window.removeEventListener('mousedown', onClick)
            window.removeEventListener('keydown', onKey)
        }
    },[open])

    function toggle(){
        if(!open && events.length){
            const newest = new Date(events[0].at).getTime()
            localStorage.setItem(LAST_SEEN_KEY, String(newest))
            setLastSeen(newest)
        }
        setOpen((v) => !v)
    }

    function goTo(e) {
        if(e?.resumeId) navigate(`/resumes/${e.resumeId}`)
        setOpen(false)
    }

    return (
        <div ref={rootRef} className="relative">
            <IconButton  
                onClick={toggle}
                title='Notifications'
                dot={unreadCount > 0}
                aria-label={`Notifications ${unreadCount ? `(${unreadCount} new)` : ''}`}
                className='cursor-pointer'
            > <Bell size={16} /> </IconButton>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute right-0 top-14 z-40 w-sm rounded-3xl bg-surface border border-border shadow-hover overflow-hidden"
                        role="dialog"
                        aria-label="Notifications"
                    >
                        <div className="flex items-center justify-between px-5 h-12 border-b border-border">
                            <div className="text-sm font-semibold text-ink">
                                Activity
                            </div>
                            {events.length > 0 && (
                                <span className="text-xs text-ink-muted tabular-nums">
                                    {events.length} recent
                                </span>
                            )}
                        </div>

                        <div className="max-h-105 overflow-y-auto">
                            {events.length == 0 ? 
                                (
                                    <div className="px-5 py-10 text-center">
                                        <div className="size-10 mx-auto rounded-2xl bg-surface-2 flex items-center justify-center text-ink-muted mb-3">
                                            <HistoryIcon size={16} />
                                        </div>
                                        <div className="text-sm font-medium text-ink">
                                            Noting here yet
                                        </div>
                                        <div className="text-xs text-ink-muted mt-1">
                                            Uploads, analyses and rewrites will show up here.
                                        </div>
                                    </div>
                                ) : (
                                    <ul>
                                        {events.map(( e, idx)=>{
                                            const Icon = ICONS[e.type] || HistoryIcon
                                            const tone = ICON_TONE[e.type] || ICON_TONE.upload
                                            return (
                                                <li key={e.id}>
                                                    <button
                                                        onClick={()=>goTo(e)}
                                                        className={`w-full flex items-start gap-3 px-5 py-3 text-left hover:bg-surface-2 transition-colors
                                                            ${idx > 0 && `border-t border-border`}`}
                                                    >
                                                        <div
                                                            className={`size-9 rounded-xl flex items-center justify-center shrink-0 `+ tone}
                                                        > <Icon size={14} /></div>

                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-sm font-medium text-ink truncate">
                                                                {e.title}
                                                            </div>
                                                            <div className="text-xs text-ink-muted mt-0.5 truncate">
                                                                {e.subtitle}
                                                            </div>
                                                            <div className="text-xs text-ink-muted shrink-0 tabular-nums mt-0.5">
                                                                {relativeTime(e.at)}
                                                            </div>
                                                        </div>
                                                    </button>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                )
                            }
                        </div>

                        <button
                            onClick={()=>{
                                navigate('/history')
                                setOpen(false)
                            }}
                            className="w-full h-11 border-t border-border text-xs font-semibold text-accent-strong hover:bg-surface-2 transition-colors"
                        >
                            View all activity
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}