import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {FileText, Mail} from "lucide-react";
import type {Contact} from "@/domain/contact/contact";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";

type Props = {
    /** The ways to get in touch, of which GitHub is linked to */
    contacts: readonly Contact[]
    /** The controls, which sit beside the text */
    children: ReactNode
}

/** Draw the heading of the projects page */
export default function ProjectsIntroduction(props: Readonly<Props>): ReactNode {
    const github = props.contacts.find(contact => contact.kind === "github")

    return (
        // The text beside the controls, stacked where the screen is narrow
        <div className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
            <div className={"space-y-4"}>
                <h1 className={"text-4xl font-bold"}>Projects</h1>

                {/* Accent Rule */}
                <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>

                <p className={"text-muted-foreground"}>
                    Things I have built, both finished and still in progress.
                </p>
                <p className={"text-muted-foreground"}>
                    Pick a tag to narrow them down.
                </p>

                {/* Where to go after looking around */}
                <nav aria-label={"Related pages"} className={"space-y-2 border-t-2 border-muted pt-6"}>
                    <p className={"text-sm text-muted-foreground"}>Want to know more?</p>
                    {github && (
                        <a
                            href={github.link}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}
                        >
                            <GithubIcon className={"size-4"}/>
                            <span>See my GitHub</span>
                            <span className={"sr-only"}> (opens in a new tab)</span>
                        </a>
                    )}
                    <Link to={"/resume"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                        <FileText/>
                        <span>Read my resumé</span>
                    </Link>
                    <Link to={"/contact"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                        <Mail/>
                        <span>Get in touch</span>
                    </Link>
                </nav>
            </div>

            {props.children}
        </div>
    )
}
