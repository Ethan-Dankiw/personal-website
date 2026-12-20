import {createFileRoute, notFound} from '@tanstack/react-router'
import ProjectDetails from "@/presentation/ui/projects/project-details";
import {PROJECTS} from "@/infrastructure/static/projects";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {projectData} from "@/presentation/tanstack/router/structured-data";

/** Find the project that the address names */
function find(identifier: string) {
    return PROJECTS.find(project => project.identifier === identifier)
}

// The trailing underscore keeps the page from being drawn inside the list of projects
export const Route = createFileRoute('/projects_/$identifier')({
    component: RouteComponent,
    loader: ({params}) => {
        const project = find(params.identifier)

        // When the address names no project
        if (!project) {
            throw notFound()
        }

        return project
    },
    head: ({params}) => {
        const project = find(params.identifier)

        // The not found page describes itself
        return project ? pageHead({
            title: `${project.name} | Ethan Dankiw`,
            description: project.description,
            path: `/projects/${project.identifier}`,
            structuredData: projectData(project),
        }) : {}
    },
})

function RouteComponent() {
    return <ProjectDetails project={Route.useLoaderData()}/>
}
