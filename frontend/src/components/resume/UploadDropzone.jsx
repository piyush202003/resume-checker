import { useState } from "react";
import { useUploadResume } from "../../hooks/useResumes";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { FileText, Loader2, UploadCloud, X } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

const MAX_BYTES = 5 * 1024 * 1024;

function formatBytes(n){
    if (n < 1024) return `${n} B`
    if (n < 1024 * 1024) return `${(n/1024).toFixed(1)} KB`
    return `${(n/1024/1024).toFixed(1)} MB`
}

export function UploadDropzone({ onUploaded, compact= false }){
    const [ file, setFile ] = useState()
    const [ title, setTitle ] = useState()
    const [ err, setErr ] = useState('')
    const upload = useUploadResume()

    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        accept: { 'application/pdf' : ['.pdf']},
        maxFiles: 1,
        maxSize: MAX_BYTES,
        multiple: false,
        onDropAccepted: (files)=>{
            setErr('')
            setFile(files[0])
            if(!title) setTitle(files[0].name.replace(/\.pdf$/i, ''))
        },
        onDropRejected: ( rejections )=> {
            const reason = rejections?.[0]?.errors?.[0]?.message || 'File rejected'
            setErr(reason)
        },
    })

    async function submit(){
        if(!file) return 
        setErr('')
        try {
            const data = await upload.mutateAsync({ file, title })
            setFile(null)
            setTitle('')
            onUploaded?.(data.resume)
        } catch (error) {
            setErr(error.message || 'Upload failed')
        }
    }

    function reset(){
        setFile(null)
        setTitle('')
        setErr('')
    }

    return (
        <div className="space-y-3">
            {!file && (
                <div
                    {...getRootProps()}
                    className={`rounded-3xl border border-dashed cursor-pointer transition-all duration-200 outline-none 
                        ${compact ? 'p-6' : 'p-10'} 
                        ${isDragActive
                            ? 'border-accent bg-accent-soft'
                            : 'border-border bg-surface-2 hover:border-accent/40 hover:bg-accent-soft/40'
                        } ${isDragReject && 'border-danger bg-red-100'}`}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            animate={isDragActive ? {y: -4} : {y: 0} }
                            className={`rounded-2xl flex items-center justify-center mb-3
                                ${compact ? 'size-10' : 'size-14'}
                                ${isDragActive
                                    ? 'bg-accent text-white'
                                    : 'bg-accent-soft text-accent-strong'
                                }`} 
                        > <UploadCloud size={compact ? 18 : 22} /> </motion.div>
                    
                        <div className={`font-display font-semibold tracking-tight ${compact ? 'text-sm' : 'text-base'}`}>
                            {isDragActive ? 'Drop it here' : 'Drop your resume PDF'}
                        </div>

                        <div className="text-xs text-ink-muted mt-1">
                            or click to browse · max 5 MB · PDF only
                        </div>
                    </div>
                </div>
            )}

            {file && (
                <div className="rounded-3xl border border-border bg-surface p-4 flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                        <FileText size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{file.name}</div>
                        <div className="text-xs text-ink-muted">{formatBytes(file.size)}</div>
                    </div>
                    <button
                        onClick={reset}
                        className="size-8 rounded-full hover:bg-surface-2 flex items-center justify-center text-ink-muted"
                        disabled={upload.isPaused}
                    > <X size={14} /> </button>
                </div>
            )}

            {file && (
                <div className="space-y-3">
                    <Input placeholder="Resume title (optional)" value={title} onChange={(e)=>setTitle(e.target.value)} />
                    <Button
                        onClick={submit}
                        variant='accent'
                        size='lg'
                        disabled={upload.isPending}
                        className='w-full'
                    >
                        {upload.isPending ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                Parsing...
                            </>
                        ) : ( 'Upload & Parse' )}
                    </Button>
                </div>
            )}

            {err && (
                <div className="text-xs text-danger bg-red-100 rounded-xl px-3 py-2">
                    {err}
                </div>
            )}
        </div>
    )
}