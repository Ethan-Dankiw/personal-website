import {ReactNode} from "react";
import {Project} from "@/domain/projects/project";
import ProjectCard from "@/presentation/ui/projects/project-card";

type Props = {
    projects: readonly Project[]
}

export default function ProjectGrid(props: Readonly<Props>): ReactNode {
    return (
        <div className={"grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3"}>
            {props.projects.map(project => (
                <ProjectCard key={project.identifier} project={project} />
            ))}
        </div>
    )
}