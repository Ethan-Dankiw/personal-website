import {ReactNode} from "react";
import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/presentation/shadcn/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger
} from "@/presentation/shadcn/components/ui/accordion";
import {Project} from "@/domain/projects/project";
import {Badge} from "@/presentation/shadcn/components/ui/badge";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {SquareArrowUpRightExit} from "lucide-react";
import ProjectImage from "@/presentation/ui/projects/project-image";
import {cn} from "cn";

type Props = {
    project: Project
}

export default function ProjectCard(props: Readonly<Props>): ReactNode {
    return (
        <Card className={"shadow-md ring-2 ring-muted"}>
            <CardHeader className={"min-h-8 content-center items-center"}>
                <CardTitle>
                    <h3>{props.project.name}</h3>
                </CardTitle>
                {props.project.link && (
                    <CardAction className={"row-span-1 self-center"}>
                        {/* Project Link */}
                        <a
                            href={props.project.link}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            aria-label={`View ${props.project.name} (opens in a new tab)`}
                            className={cn(buttonVariants({variant: "outline", size: "icon"}))}
                        >
                            <SquareArrowUpRightExit/>
                        </a>
                    </CardAction>
                )}
            </CardHeader>

            {/* Project Image */}
            <CardContent>
                <div className={"aspect-video w-full rounded-lg"}>
                    <ProjectImage image={props.project.image} name={props.project.name}/>
                </div>
            </CardContent>

            {/* Expandable Details */}
            <CardFooter className={"border-t-2 border-muted py-0"}>
                <Accordion>
                    <AccordionItem value={"details"}>
                        <AccordionTrigger heading={<h4/>} className={"cursor-pointer"}>
                            Details<span className={"sr-only"}> about {props.project.name}</span>
                        </AccordionTrigger>
                        <AccordionContent className={"flex flex-col pb-4"} keepMounted={true}>
                            <p className={"text-muted-foreground"}>{props.project.description}</p>
                            <div className={"flex flex-row flex-wrap gap-2"}>
                                {props.project.tags.map(tag => (
                                    <Badge key={tag} variant={"secondary"} className={"capitalize"}>{tag}</Badge>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardFooter>
        </Card>
    )
}
