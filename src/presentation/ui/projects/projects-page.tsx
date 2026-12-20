import {ReactNode, useEffect, useState} from "react";
import {getRouteApi} from "@tanstack/react-router";
import type {Contact} from "@/domain/contact/contact";
import type {Project} from "@/domain/projects/project";
import type {ProjectTag} from "@/domain/projects/project-tag";
import {ProjectFilter} from "@/domain/projects/project-filter";
import {ProjectGrouping} from "@/domain/projects/project-grouping";
import ProjectsIntroduction from "@/presentation/ui/projects/projects-introduction";
import ProjectsContent from "@/presentation/ui/projects/projects-content";
import ProjectFilterBar from "@/presentation/ui/projects/project-filter-bar";
import ProjectGroupMenu from "@/presentation/ui/projects/project-group-menu";

/** Represents the route the page is drawn by, which holds the chosen tags and grouping in its address */
const route = getRouteApi("/projects")

type Props = {
    projects: readonly Project[]
    /** Every tag there is, used or not */
    tags: readonly ProjectTag[]
    contacts: readonly Contact[]
}

/** Draw the projects page, narrowed and grouped as the address says */
export default function ProjectsPage(props: Readonly<Props>): ReactNode {
    const {tags, group} = route.useSearch()
    const navigate = route.useNavigate()

    // Offer only the tags that at least one project has
    const available = props.tags
        .filter(tag => props.projects.some(project => project.tags.some(used => used.name === tag.name)))

    // The page is built without a filter or grouping, so those in the address are applied once it has loaded
    const [loaded, setLoaded] = useState(false)
    useEffect(() => setLoaded(true), [])

    const selected = ProjectFilter.from(loaded && tags ? tags.split(",") : [], available)
    const grouping = ProjectGrouping.from(loaded ? group : undefined)
    const projects = props.projects.filter(project => ProjectFilter.matches(selected, project))

    // A chosen tag stays on offer, so that it can always be dropped
    const offered = available
        .filter(tag => selected.includes(tag) || ProjectFilter.offers(selected, tag, props.projects))

    // Keep both choices in the address, without adding to the history or moving the page
    const change = (names: readonly string[], next: ProjectGrouping) => void navigate({
        search: {
            ...(names.length > 0 && {tags: names.join(",")}),
            ...(next !== "status" && {group: next}),
        },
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
                    onChange={names => change(names, grouping)}
                >
                    <ProjectGroupMenu
                        selected={grouping}
                        onChange={next => change(selected.map(tag => tag.name), next)}
                    />
                </ProjectFilterBar>
            </ProjectsIntroduction>

            <ProjectsContent projects={projects} grouping={grouping} tags={available}/>
        </div>
    )
}
