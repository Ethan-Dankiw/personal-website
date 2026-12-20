import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {Download, Mail, PanelsTopLeft} from "lucide-react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {DOWNLOAD_NAME, RESUME_PATH} from "@/presentation/ui/resume/resume-file";

/** Draw what the resumé is, with the ways to take it away or read further */
export default function ResumeIntroduction(): ReactNode {
    return (
        // Stays in view while the page scrolls past the document
        <aside className={"space-y-6 lg:sticky lg:top-8"}>
            <div className={"space-y-4"}>
                <h1 className={"text-4xl font-bold"}>Resumé</h1>

                {/* Accent Rule */}
                <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>

                <p className={"text-muted-foreground"}>
                    My education, experience and skills. Read it here or download it.
                </p>
            </div>

            <a
                href={RESUME_PATH}
                download={DOWNLOAD_NAME}
                className={cn(buttonVariants({variant: "default", size: "lg"}), "w-full gap-2")}
            >
                <Download/>
                <span>Download PDF</span>
            </a>

            {/* Where to go after reading */}
            <nav aria-label={"Related pages"} className={"space-y-2 border-t-2 border-muted pt-6"}>
                <p className={"text-sm text-muted-foreground"}>Want to know more?</p>
                <Link to={"/projects"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                    <PanelsTopLeft/>
                    <span>See my projects</span>
                </Link>
                <Link to={"/contact"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                    <Mail/>
                    <span>Get in touch</span>
                </Link>
            </nav>
        </aside>
    )
}
