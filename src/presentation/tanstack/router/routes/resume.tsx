import {createFileRoute} from '@tanstack/react-router'
import ResumeSection from "@/presentation/ui/resume/resume-section";

export const Route = createFileRoute('/resume')({
    component: RouteComponent,
})

function RouteComponent() {
    return <ResumeSection />
}
