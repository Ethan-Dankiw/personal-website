import {ReactNode} from "react";
import type {Project} from "@/domain/projects/project";
import ProjectOverview from "@/presentation/ui/projects/project-overview";
import ProjectContent from "@/presentation/ui/projects/project-content";

type Props = {
    project: Project
}

/** Draw the page of one project */
export default function ProjectPage(props: Readonly<Props>): ReactNode {
    return (
        <article className={"mx-auto max-w-3xl space-y-10"}>
            <ProjectOverview project={props.project}/>
            <ProjectContent project={props.project}/>
        </article>
    )
}
