import {ReactNode, useEffect, useState} from "react";
import {getRouteApi} from "@tanstack/react-router";
import type {Contact} from "@/domain/contact/contact";
import type {Project} from "@/domain/projects/project";
import type {ProjectTag} from "@/domain/projects/project-tag";
import {ProjectFilter} from "@/domain/projects/project-filter";
import ProjectsIntroduction from "@/presentation/ui/projects/projects-introduction";
import ProjectsContent from "@/presentation/ui/projects/projects-content";
import ProjectFilterBar from "@/presentation/ui/projects/project-filter-bar";

/** Represents the route the page is drawn by, which holds the chosen tags in its address */
const route = getRouteApi("/projects")

type Props = {
    projects: readonly Project[]
    /** Every tag there is, used or not */
    tags: readonly ProjectTag[]
    contacts: readonly Contact[]
}

/** Draw the projects page, narrowed to the tags named in the address */
export default function ProjectsPage(props: Readonly<Props>): ReactNode {
    const {tags} = route.useSearch()
    const navigate = route.useNavigate()

    // Offer only the tags that at least one project has
    const available = props.tags
        .filter(tag => props.projects.some(project => project.tags.some(used => used.name === tag.name)))

    // The page is built without a filter, so one in the address is applied once it has loaded
    const [loaded, setLoaded] = useState(false)
    useEffect(() => setLoaded(true), [])

    const selected = ProjectFilter.from(loaded && tags ? tags.split(",") : [], available)
    const projects = props.projects.filter(project => ProjectFilter.matches(selected, project))

    // A chosen tag stays on offer, so that it can always be dropped
    const offered = available
        .filter(tag => selected.includes(tag) || ProjectFilter.offers(selected, tag, props.projects))

    // Keep the choice in the address, without adding to the history or moving the page
    const change = (names: readonly string[]) => void navigate({
        search: names.length > 0 ? {tags: names.join(",")} : {},
        replace: true,
        resetScroll: false,
    })

    return (
        <div className={"space-y-8"}>
            <ProjectsIntroduction contacts={props.contacts}>
                <ProjectFilterBar
                    available={available}
                    offered={offered}
                    selected={selected}
                    shown={projects.length}
                    total={props.projects.length}
                    onChange={change}
                />
            </ProjectsIntroduction>

            <ProjectsContent projects={projects}/>
        </div>
    )
}
