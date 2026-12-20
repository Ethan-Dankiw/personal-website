import {ReactNode} from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger
} from "@/presentation/shadcn/components/ui/accordion";
import type {Project} from "@/domain/projects/project";
import {ProjectGroup} from "@/domain/projects/project-group";
import type {ProjectGrouping} from "@/domain/projects/project-grouping";
import {ProjectStatus} from "@/domain/projects/project-status";
import type {ProjectTag} from "@/domain/projects/project-tag";
import ProjectGrid from "@/presentation/ui/projects/project-grid";

type Props = {
    projects: readonly Project[]
    /** What the sections are made from */
    grouping: ProjectGrouping
    /** Every tag a section can be made for */
    tags: readonly ProjectTag[]
}

/** Draw the projects in sections */
export default function ProjectsContent(props: Readonly<Props>): ReactNode {
    // Every section there could be, so one that a filter brings back starts open too
    const keys = [...ProjectStatus.ALL, ...props.tags.map(tag => tag.name), ProjectGroup.UNTAGGED]

    return (
        <>
            {props.projects.length === 0 && <p className={"text-muted-foreground"}>No project has that combination of tags.</p>}

            {/* Every section starts open, and they open and close independently. A new grouping starts afresh */}
            <Accordion key={props.grouping} multiple={true} defaultValue={keys} className={"gap-8"}>
                {ProjectGroup.from(props.grouping, props.projects, props.tags).map(group => (
                    <AccordionItem key={group.key} value={group.key} className={"not-last:border-b-0"}>
                        <AccordionTrigger
                            heading={<h2/>}
                            className={"cursor-pointer items-center border-2 border-muted bg-card px-4 py-3 text-2xl font-bold shadow-md hover:bg-card/30 hover:no-underline **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:text-foreground"}
                        >
                            {group.name}
                        </AccordionTrigger>
                        {/* Stay mounted so closed sections are still pre-rendered. The height follows
                            the content, so a card can expand. The padding keeps card shadows unclipped */}
                        <AccordionContent keepMounted={true} className={"h-auto px-1 pt-4 pb-6"}>
                            <ProjectGrid projects={group.projects}/>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </>
    )
}
