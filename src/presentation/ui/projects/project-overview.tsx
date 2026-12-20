import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {ArrowLeft, SquareArrowUpRightExit} from "lucide-react";
import type {Project} from "@/domain/projects/project";
import {ProjectStatus} from "@/domain/projects/project-status";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import ProjectTags from "@/presentation/ui/projects/project-tags";

type Props = {
    project: Project
}

/** Draw what a project is, before the longer account of it */
export default function ProjectOverview(props: Readonly<Props>): ReactNode {
    const {project} = props

    return (
        <header className={"space-y-4"}>
            <Link to={"/projects"} className={cn(buttonVariants({variant: "ghost"}), "-ml-2.5 gap-2")}>
                <ArrowLeft/>
                <span>All projects</span>
            </Link>

            {/* The link wraps under a name too long to share its row */}
            <div className={"flex flex-wrap items-start justify-between gap-4"}>
                {/* The rule stays with the name, even when the link wraps */}
                <div className={"space-y-4"}>
                    <h1 className={"text-4xl font-bold"}>{project.name}</h1>

                    {/* Accent Rule */}
                    <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>
                </div>

                {project.link && (
                    <a
                        href={project.link}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        className={cn(buttonVariants({variant: "outline", size: "lg"}), "gap-2")}
                    >
                        <SquareArrowUpRightExit/>
                        <span>View the code</span>
                        <span className={"sr-only"}> (opens in a new tab)</span>
                    </a>
                )}
            </div>

            <p className={"text-muted-foreground"}>{project.description}</p>

            <div className={"flex flex-wrap items-center gap-2"}>
                {/* The status is not a tag, so it is plain text beside a dot, filled once completed */}
                <span className={"mr-1 flex items-center gap-1.5 border-r-2 border-muted pr-3 text-sm text-muted-foreground"}>
                    <span
                        aria-hidden={true}
                        className={cn("size-2 rounded-full border-2 border-primary-highlight", project.status === "completed" && "bg-primary-highlight")}
                    />
                    {ProjectStatus.format(project.status)}
                </span>
                <ProjectTags tags={project.tags}/>
            </div>
        </header>
    )
}
