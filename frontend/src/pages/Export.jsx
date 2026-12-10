import { useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useFullVersion, useResume } from "../hooks/useResumes"
import { useEffect, useMemo, useState } from "react"
import { Skeleton } from "../components/ui/Skeleton"
import { EmptyState } from "../components/ui/EmptyState"
import { ArrowLeft, Download, FileText, Loader2 } from "lucide-react"
import { Button } from "../components/ui/Button"
import { PageHeader } from "../components/layout/PageHeader"
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { VersionSwithcer } from "../components/resume/VersionSwithcer"
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
import { ResumeDocument } from "../components/export/ResumeDocument"
import { Badge } from "../components/ui/Badge"

export function ExportPage(){

    const { id } = useParams()
    const nav = useNavigate()
    const { user } = useAuth()

    const { data, isLoading, error } = useResume(id)
    const resume = data?.resume
    const versions = data?.versions || []

    const [ activeVersionId, setActiveVersionId ] = useState(null)
    useEffect(()=>{
        if (!activeVersionId && versions.length){
            setActiveVersionId(resume?.currentVersionId || versions[versions.length])
        }
    }, [ versions, resume, activeVersionId])

    const fullVersion = useFullVersion( id, activeVersionId)
    const version = fullVersion.data

    const docProps = useMemo(()=>{
        return { user, version, title: resume?.title}
    }, [ user, version, resume?.title])

    const fileName = useMemo(()=>{
        const base = (resume?.title || 'resume').replace(/[^a-z0-9\-_]/gi, '')
        return `${base}_${version?.label || 'V1'}.pdf`
    }, [ resume?.title, version?.label])

    if (isLoading){
        return (
            <div className="space-y-4">
                <Skeleton className={'h-12 w-1/3 rounded-2xl'} />
                <Skeleton className={'h-150 rounded-3xl'} />
            </div>
        )
    }

    if (error){
        return (
            <EmptyState 
                icon={FileText}
                title={"Couldn't load resume"}
                description={error.message}
                action={
                    <Button variant='outline' onClick={()=>nav('/resumes')}>
                        Back to resumes
                    </Button>
                }
            />
        )
    }
    return (
        <div className="space-y-6">
            <PageHeader 
                title={`Export -- ${resume?.title || 'Resume'}`}
                description={'Preview a clean ATS-firendly PDF and download when it looks rights.'}
                actions={
                    <div className="flex items-center gap-2">
                        <Button variant='ghost' onClick={()=>nav(`/resumes/${id}`)}>
                            <ArrowLeft size={14} /> Back to resume
                        </Button>
                    </div>
                }
            />

            <Card>
                <CardHeader className={'flex-wrap'}>
                    <div>
                        <CardTitle className={'text-base'}>Version</CardTitle>
                        <CardDescription className={'mt-1'}>Choose which version to export</CardDescription>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <VersionSwithcer 
                            versions={versions}
                            activeId={activeVersionId}
                            onChange={setActiveVersionId}
                        />

                        {version && (
                            <PDFDownloadLink
                                document={<ResumeDocument {...docProps} />}
                                fileName={fileName}
                            >
                                {({loading})=>(
                                    <Button variant='accent' size='md' disabled={loading}>
                                        {loading ? (
                                            <>
                                                <Loader2 size={14} className="animate-spin" /> Preparing...
                                            </>
                                        ) : (
                                            <>
                                                <Download size={14} /> Download PDF
                                            </>
                                        )}
                                    </Button>
                                )}
                            </PDFDownloadLink>
                        )}
                        
                    </div>
                </CardHeader>

                {version?.sourceType === 'rewrite' && (
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                        <Badge tone={'accent'} >AI-Improved</Badge>
                        This version was generated by allplying AI rewrites
                    </div>
                )}
            </Card>

            {fullVersion.isLoading && (
                <Skeleton className={'h-200 rounded-3xl'} />
            )}

            {fullVersion.error && (
                <EmptyState 
                    icon={FileText}
                    title={"Couldn't load this version"}
                    description={fullVersion.error.message}
                />
            )}

            {version && (
                <Card padding='none' className='overflow-hidden'>
                    <PDFViewer
                        showToolbar={false}
                        style={{
                            width: '100%',
                            height: "min(85vh, 1000px)",
                            border: 'none',
                            borderRadius: 20,
                        }}
                    >
                        <ResumeDocument {...docProps}/>
                    </PDFViewer>
                </Card>
            )}
        </div>
    )
}