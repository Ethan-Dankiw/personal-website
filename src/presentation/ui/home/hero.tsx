import {ReactNode} from "react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";

export default function HomeHeroSection(): ReactNode {
    return (
        <section className={"space-y-8"}>
            {/* Personal Information */}
            <div className={"text-center space-y-2"}>
                <h1 className={"text-6xl"}>Ethan Dankiw</h1>
                <p>yada yada yada</p>
            </div>

            {/* Social Links */}
            <div className={"flex flex-row justify-center gap-2"}>
                {/* GitHub Profile */}
                <a
                    href={"https://github.com/ethan-dankiw"}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn("space-x-1", buttonVariants({variant: "outline"}))}
                >
                    <GithubIcon />
                    <span>ethan-dankiw</span>
                </a>

                {/* LinkedIn Profile */}
                <a
                    href={"https://linkedin.com/in/ethan-dankiw"}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    className={cn("space-x-1", buttonVariants({variant: "outline"}))}
                >
                    <LinkedinIcon />
                    <span>ethan-dankiw</span>
                </a>
            </div>
        </section>
    )
}