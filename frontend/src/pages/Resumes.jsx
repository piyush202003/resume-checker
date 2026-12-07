import { useNavigate } from "react-router-dom"
import { useResumesList } from "../hooks/useResumes"
import { PageHeader } from "../components/layout/PageHeader"
import { Card, CardDescription, CardHeader, CardTitle } from "../components/ui/Card"
import { UploadDropzone } from "../components/resume/UploadDropzone"

export function Resumes(){

    const nav = useNavigate()
    const { data: resumes, isLoading } = useResumesList()

    function handleUploaded(resume) {
        nav(`/resumes/${resume._id}`)
    }
    return (
        <div className="space-y-6">
            <PageHeader 
                title={'Your Resumes'}
                description={'Upload a new one or pick up where you left off.'}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5">
                    <Card>
                        <CardHeader>
                            <div>
                                <CardTitle className={'text-base'}>Upload a resume</CardTitle>
                                <CardDescription className={'mt-1'}>
                                    PDF only. We extracct the text and create version V1.
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <UploadDropzone onUploaded={handleUploaded} />
                    </Card>
                </div>
            </div>
        </div>
    )
}