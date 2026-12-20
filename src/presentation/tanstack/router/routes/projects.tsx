import {createFileRoute} from '@tanstack/react-router'
import ProjectsPage from "@/presentation/ui/projects/projects-page";
import {PROJECTS} from "@/infrastructure/static/projects";
import {CONTACTS} from "@/infrastructure/static/contacts";
import {TAGS} from "@/infrastructure/static/project-tags";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {projectListData} from "@/presentation/tanstack/router/structured-data";

/** Represents what the address says about the page: the chosen tags, separated by commas, and the grouping */
type Search = {
    readonly tags?: string;
    readonly group?: string;
}

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
    validateSearch: (search): Search => ({
        ...(typeof search["tags"] === "string" && {tags: search["tags"]}),
        ...(typeof search["group"] === "string" && {group: search["group"]}),
    }),
    head: () => pageHead({
        title: "Projects | Ethan Dankiw",
        description: "Software projects by Ethan Dankiw, both completed and in progress.",
        path: "/projects",
        structuredData: projectListData(PROJECTS),
    }),
})

function RouteComponent() {
    return <ProjectsPage projects={PROJECTS} tags={Object.values(TAGS)} contacts={CONTACTS}/>
}
