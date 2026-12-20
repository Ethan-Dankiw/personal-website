import {ReactNode} from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger
} from "@/presentation/shadcn/components/ui/accordion";
import {Project} from "@/domain/projects/project";
import {ProjectStatus} from "@/domain/projects/project-status";
import ProjectGrid from "@/presentation/ui/projects/project-grid";

type Props = {
    projects: readonly Project[]
}

/** Draw the projects in a section for each status */
export default function ProjectsContent(props: Readonly<Props>): ReactNode {
    return (
        <>
            {props.projects.length === 0 && <p className={"text-muted-foreground"}>No project has that combination of tags.</p>}

            {/* Every section starts open, and they open and close independently */}
            <Accordion multiple={true} defaultValue={[...ProjectStatus.ALL]} className={"gap-8"}>
                {ProjectStatus.ALL.map(status => {
                    const projects = props.projects.filter(project => project.status === status)

                    // Leave out a heading that would have nothing below it
                    if (projects.length === 0) {
                        return null
                    }

                    return (
                        <AccordionItem key={status} value={status} className={"not-last:border-b-0"}>
                            <AccordionTrigger
                                heading={<h2/>}
                                className={"cursor-pointer items-center border-2 border-muted bg-card px-4 py-3 text-2xl font-bold shadow-md hover:bg-card/30 hover:no-underline **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:text-foreground"}
                            >
                                {ProjectStatus.format(status)}
                            </AccordionTrigger>
                            {/* Stay mounted so closed sections are still pre-rendered. The height follows
                                the content, so a card can expand. The padding keeps card shadows unclipped */}
                            <AccordionContent keepMounted={true} className={"h-auto px-1 pt-4 pb-6"}>
                                <ProjectGrid projects={projects}/>
                            </AccordionContent>
                        </AccordionItem>
                    )
                })}
            </Accordion>
        </>
    )
}
