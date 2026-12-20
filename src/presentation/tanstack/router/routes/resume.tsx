import {createFileRoute} from '@tanstack/react-router'
import ResumeSection from "@/presentation/ui/resume/resume-section";
import {pageHead} from "@/presentation/tanstack/router/page-head";

export const Route = createFileRoute('/resume')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Resumé | Ethan Dankiw",
        description: "Read or download the resumé of Ethan Dankiw, software developer.",
        path: "/resume",
    }),
})

function RouteComponent() {
    return <ResumeSection />
}
