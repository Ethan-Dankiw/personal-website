import {ReactNode} from "react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";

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
                <p className={"text-muted-foreground"}>yada yada yada</p>
            </div>

            {/* Social Links */}
            <div className={"flex flex-row flex-wrap justify-center gap-3"}>
                {/* GitHub Profile */}
                <a
                    href={"https://github.com/ethan-dankiw"}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn(buttonVariants({variant: "default", size: "lg"}), "gap-2")}
                >
                    <GithubIcon />
                    <span>ethan-dankiw</span>
                </a>

                {/* LinkedIn Profile */}
                <a
                    href={"https://linkedin.com/in/ethan-dankiw"}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn(buttonVariants({variant: "secondary", size: "lg"}), "gap-2")}
                >
                    <LinkedinIcon />
                    <span>ethan-dankiw</span>
                </a>
            </div>
        </section>
    )
}