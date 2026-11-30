import { PenLine, Sparkles, Upload } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useHistory } from "../../hooks/useAnalytics"
import { useMemo, useRef, useState } from "react"

const ICONS = {
  upload: Upload,
  analyze: Sparkles,
  rewrite: PenLine,
}

const ICON_TONE = {
  upload: "bg-[var(--surface-2)] text-[var(--ink-muted)]",
  analyze: "bg-[var(--accent-soft)] text-[var(--accent-strong)]",
  rewrite: "bg-[#FBEFD9] text-[var(--warning)]",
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
}