import {createFileRoute} from '@tanstack/react-router'
import ResumePage from "@/presentation/ui/resume/resume-page";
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
    return <ResumePage/>
}
