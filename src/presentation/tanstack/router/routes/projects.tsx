import {createFileRoute} from '@tanstack/react-router'
import ProjectSections from "@/presentation/ui/projects/project-sections";
import {PROJECTS} from "@/infrastructure/static/projects";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {projectListData} from "@/presentation/tanstack/router/structured-data";

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Projects | Ethan Dankiw",
        description: "Software projects by Ethan Dankiw, both completed and in progress.",
        path: "/projects",
        structuredData: projectListData(PROJECTS),
    }),
})

function RouteComponent() {
    return (
        <ProjectSections projects={PROJECTS} />
    )
}
