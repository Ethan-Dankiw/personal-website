import {ReactNode} from "react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";
import {FileText, Mail, PanelsTopLeft} from "lucide-react";
import {Link} from "@tanstack/react-router";

/**
 * Draw the introduction shown at the top of the home page
 */
export default function HomeHeroSection(): ReactNode {
    return (
        <section className={"space-y-8"}>
            {/* Personal Information */}
            <div className={"flex flex-col items-center gap-4 text-center"}>
                <h1 className={"text-4xl font-bold sm:text-6xl"}>
                    <span className={"text-primary-highlight"}>Ethan</span> Dankiw
                </h1>
                {/* Accent Rule */}
                <span aria-hidden={true} className={"h-1 w-16 rounded-full bg-tertiary-highlight"}/>
                <p className={"text-muted-foreground max-w-2xl"}>
                    Honours level software developer working mostly in Rust, TypeScript and Java.
                    I like building tools for problems I run into, especially on Linux.
                </p>
                <p className={"text-muted-foreground max-w-2xl"}>
                    I like code that is well thought through: designed properly, easy to maintain, and with good test
                    coverage. I also like
                    adding quality of life features, and safeguards so that unwanted runtime errors don't happen in the
                    first place.
                </p>
            </div>

            {/* Calls to Action */}
            <div className={"flex flex-row flex-wrap justify-center gap-3 max-[22.5rem]:flex-col"}>
                {/* View Projects */}
                <Link to={"/projects"} className={cn(buttonVariants({variant: "default", size: "lg"}), "gap-2")}>
                    <PanelsTopLeft/>
                    <span>Projects</span>
                </Link>

                {/* View Resume */}
                <Link to={"/resume"} className={cn(buttonVariants({variant: "secondary", size: "lg"}), "gap-2")}>
                    <FileText/>
                    <span>Resumé</span>
                </Link>

                {/* Goto Contacts Page */}
                <Link to={"/contact"} className={cn(buttonVariants({variant: "tertiary", size: "lg"}), "gap-2")}>
                    <Mail/>
                    <span>Contact</span>
                </Link>
            </div>
        </section>
    )
}