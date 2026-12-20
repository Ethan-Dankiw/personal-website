import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {ArrowLeft, SquareArrowUpRightExit} from "lucide-react";
import type {Project} from "@/domain/projects/project";
import type {ProjectWriteUp} from "@/domain/projects/project-write-up";
import {ProjectStatus} from "@/domain/projects/project-status";
import {Badge} from "@/presentation/shadcn/components/ui/badge";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {ZoomableImage} from "@/presentation/ui/projects/project-image";

/** Represents the headings of a write-up, in the order they are read */
const SECTIONS: readonly (readonly [keyof ProjectWriteUp, string])[] = [
    ["problem", "The problem"],
    ["design", "How it is built"],
    ["lessons", "What I learned"],
]

type Props = {
    project: Project
}

/** Draw everything there is to say about one project */
export default function ProjectDetails(props: Readonly<Props>): ReactNode {
    const {project} = props
    // A project may have one screenshot, several or none
    const screenshots = [project.image ?? []].flat()

    return (
        <article className={"mx-auto max-w-3xl space-y-10"}>
            <header className={"space-y-4"}>
                <Link to={"/projects"} className={cn(buttonVariants({variant: "ghost"}), "-ml-2.5 gap-2")}>
                    <ArrowLeft/>
                    <span>All projects</span>
                </Link>

                <h1 className={"text-4xl font-bold"}>{project.name}</h1>

                {/* Accent Rule */}
                <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>

                <p className={"text-muted-foreground"}>{project.description}</p>

                <div className={"flex flex-wrap items-center gap-2"}>
                    <Badge variant={"outline"}>{ProjectStatus.format(project.status)}</Badge>
                    {project.tags.map(tag => (
                        <Badge key={tag} variant={"secondary"} className={"capitalize"}>{tag}</Badge>
                    ))}
                </div>

                {project.link && (
                    <a
                        href={project.link}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        className={cn(buttonVariants({variant: "default", size: "lg"}), "gap-2")}
                    >
                        <SquareArrowUpRightExit/>
                        <span>View the code</span>
                        <span className={"sr-only"}> (opens in a new tab)</span>
                    </a>
                )}
            </header>

            {/* Only the parts that have been written are shown */}
            {SECTIONS.map(([part, heading]) => project.writeUp?.[part] && (
                <section key={part} className={"space-y-3"}>
                    <h2 className={"text-2xl font-bold"}>{heading}</h2>
                    {project.writeUp[part].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </section>
            ))}

            {screenshots.length > 0 && (
                <section className={"space-y-6"}>
                    <h2 className={"text-2xl font-bold"}>Screenshots</h2>
                    {screenshots.map(screenshot => (
                        <figure key={screenshot.source} className={"space-y-2"}>
                            <div className={"aspect-video w-full"}>
                                <ZoomableImage screenshot={screenshot}/>
                            </div>
                            <figcaption className={"text-sm text-muted-foreground"}>{screenshot.description}</figcaption>
                        </figure>
                    ))}
                </section>
            )}
        </article>
    )
}
