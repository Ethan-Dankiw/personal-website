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
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";
import {cn} from "@/presentation/shadcn/lib/utils";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {SquareArrowUpRightExit} from "lucide-react";

type Props = {
    project: Project
}

export default function ProjectCard(props: Readonly<Props>): ReactNode {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{props.project.name}</CardTitle>
                <CardDescription>{props.project.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className={"min-w-full min-h-32 ="}></div>
            </CardContent>
            <CardFooter>
                {/* Project Link */}
                <a
                    href={props.project.link}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn(buttonVariants({variant: "link"}))}
                >
                    <SquareArrowUpRightExit />
                    <span>View Project</span>
                </a>
            </CardFooter>
        </Card>
    )
}