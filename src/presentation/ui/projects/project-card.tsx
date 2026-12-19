import {ReactNode} from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
} from "@/presentation/shadcn/components/ui/card";
import {Project} from "@/domain/projects/project";
import {Badge} from "@/presentation/shadcn/components/ui/badge";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {SquareArrowUpRightExit} from "lucide-react";
import {Skeleton} from "@/presentation/shadcn/components/ui/skeleton";
import {cn} from "@/presentation/shadcn/lib/utils";

type Props = {
    project: Project
}

export default function ProjectCard(props: Readonly<Props>): ReactNode {
    return (
        <Card className={"shadow-md"}>
            <CardHeader>
                <CardTitle>{props.project.name}</CardTitle>
                <CardDescription>{props.project.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className={"aspect-video w-full"}>
                    {props.project.image ? (
                        <img src={props.project.image} alt={""}/>
                    ) : (
                        <Skeleton className={"w-full h-full border rounded-md"}/>
                    )}
                </div>
            </CardContent>
            <CardFooter className={"justify-between"}>
                <div className={"flex flex-row flex-wrap gap-2"}>
                    {props.project.tags.map(tag => (
                        <Badge key={tag} variant={"secondary"} className={"capitalize"}>{tag}</Badge>
                    ))}
                </div>

                {/* Project Link */}
                <a
                    href={props.project.link}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn(buttonVariants({variant: "default"}), "border-primary-border")}
                >
                    <SquareArrowUpRightExit/>
                    <span>View Project</span>
                </a>
            </CardFooter>
        </Card>
    )
}