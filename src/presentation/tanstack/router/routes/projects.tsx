import {createFileRoute} from '@tanstack/react-router'
import {useEffect, useState} from "react";
import ProjectSections from "@/presentation/ui/projects/project-sections";
import ProjectIntroduction from "@/presentation/ui/projects/project-introduction";
import ProjectFilterBar from "@/presentation/ui/projects/project-filter-bar";
import {ProjectFilter} from "@/domain/projects/project-filter";
import {PROJECTS} from "@/infrastructure/static/projects";
import {CONTACTS} from "@/infrastructure/static/contacts";
import {TAGS} from "@/infrastructure/static/project-tags";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {projectListData} from "@/presentation/tanstack/router/structured-data";

/** Represents the tags that at least one project has */
const AVAILABLE_TAGS = Object.values(TAGS)
    .filter(tag => PROJECTS.some(project => project.tags.some(used => used.name === tag.name)))

/** Represents what the address says about the page, with the chosen tags separated by commas */
type Search = {
    readonly tags?: string;
}

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
    validateSearch: (search): Search => typeof search["tags"] === "string" ? {tags: search["tags"]} : {},
    head: () => pageHead({
        title: "Projects | Ethan Dankiw",
        description: "Software projects by Ethan Dankiw, both completed and in progress.",
        path: "/projects",
        structuredData: projectListData(PROJECTS),
    }),
})

function RouteComponent() {
    const {tags} = Route.useSearch()
    const navigate = Route.useNavigate()

    // The page is built without a filter, so one in the address is applied once it has loaded
    const [loaded, setLoaded] = useState(false)
    useEffect(() => setLoaded(true), [])

    const selected = ProjectFilter.from(loaded && tags ? tags.split(",") : [], AVAILABLE_TAGS)
    const projects = PROJECTS.filter(project => ProjectFilter.matches(selected, project))

    // A chosen tag stays on offer, so that it can always be dropped
    const offered = AVAILABLE_TAGS
        .filter(tag => selected.includes(tag) || ProjectFilter.offers(selected, tag, PROJECTS))

    // Keep the choice in the address, without adding to the history or moving the page
    const change = (names: readonly string[]) => void navigate({
        search: names.length > 0 ? {tags: names.join(",")} : {},
        replace: true,
        resetScroll: false,
    })

    return (
        <ProjectSections projects={projects}>
            {/* The introduction beside the filter, stacked where the screen is narrow */}
            <div className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
                <ProjectIntroduction contacts={CONTACTS}/>

                <ProjectFilterBar
                    available={AVAILABLE_TAGS}
                    offered={offered}
                    selected={selected}
                    shown={projects.length}
                    total={PROJECTS.length}
                    onChange={change}
                />
            </div>

            {projects.length === 0 && <p className={"text-muted-foreground"}>No project has that combination of tags.</p>}
        </ProjectSections>
    )
}
