import {ReactNode} from "react";
import type {Project} from "@/domain/projects/project";
import type {ProjectWriteUp} from "@/domain/projects/project-write-up";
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

/** Draw the write-up and screenshots of a project */
export default function ProjectContent(props: Readonly<Props>): ReactNode {
    const {project} = props
    // A project may have one screenshot, several or none
    const screenshots = [project.image ?? []].flat()

    return (
        <>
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
        </>
    )
}
