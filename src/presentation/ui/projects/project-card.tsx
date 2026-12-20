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
import {Link} from "@tanstack/react-router";
import {ANIMATED_UNDERLINE} from "@/presentation/ui/layout/link-styles";

type Props = {
    project: Project
}

export default function ProjectCard(props: Readonly<Props>): ReactNode {
    return (
        <Card className={"shadow-md ring-2 ring-muted"}>
            <CardHeader className={"min-h-8 content-center items-center"}>
                <CardTitle>
                    <h3>
                        <Link to={"/projects/$identifier"} params={{identifier: props.project.identifier}} className={ANIMATED_UNDERLINE}>
                            {props.project.name}
                        </Link>
                    </h3>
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
            {/* Unpadded, so the trigger and its focus outline span the whole footer */}
            <CardFooter className={"border-t-2 border-muted p-0"}>
                <Accordion>
                    <AccordionItem value={"details"}>
                        <AccordionTrigger
                            heading={<h4/>}
                            // Closed, it is the bottom of the card, so it follows the rounded corners
                            className={"cursor-pointer pointer-coarse:min-h-11 rounded-none px-(--card-spacing) aria-[expanded=false]:rounded-b-xl"}
                        >
                            Details<span className={"sr-only"}> about {props.project.name}</span>
                        </AccordionTrigger>
                        <AccordionContent className={"flex flex-col px-(--card-spacing) pb-4"} keepMounted={true}>
                            <p className={"text-muted-foreground"}>{props.project.description}</p>
                            <div className={"flex flex-row flex-wrap gap-2"}>
                                {props.project.tags.map(tag => (
                                    <Badge key={tag} variant={"secondary"} className={"capitalize"}>{tag}</Badge>
                                ))}
                            </div>
                            <Link
                                to={"/projects/$identifier"}
                                params={{identifier: props.project.identifier}}
                                className={cn(buttonVariants({variant: "outline"}), "self-start")}
                            >
                                Read more<span className={"sr-only"}> about {props.project.name}</span>
                            </Link>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardFooter>
        </Card>
    )
}
