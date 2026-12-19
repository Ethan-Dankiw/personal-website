import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {Download, ExternalLink, FileText, Mail, PanelsTopLeft} from "lucide-react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";

/** Represents where the résumé is served from, which is the `public` folder */
const RESUME_PATH = "/resume.pdf"

/** Represents the name the résumé is saved under */
const DOWNLOAD_NAME = "Ethan-Dankiw-Resume.pdf"

/**
 * Draw the résumé beside the ways to take it away or read further
 */
export default function ResumeSection(): ReactNode {
    return (
        <section className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
            {/* Stays in view while the page scrolls past the document */}
            <aside className={"space-y-6 lg:sticky lg:top-8"}>
                <div className={"space-y-4"}>
                    <h1 className={"text-4xl font-bold"}>Resume</h1>

                    {/* Accent Rule */}
                    <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>

                    <p className={"text-muted-foreground"}>
                        My experience, education and skills. Read it here or download it.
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

            {/* Document Viewer */}
            <figure className={"min-w-0 overflow-hidden rounded-xl border-2 border-muted bg-card shadow-md"}>
                <figcaption className={"flex items-center justify-between gap-2 border-b-2 border-muted bg-muted/50 px-4 py-2"}>
                    <span className={"flex min-w-0 items-center gap-2 text-sm font-medium"}>
                        <FileText aria-hidden={true} className={"size-4 shrink-0"}/>
                        <span className={"truncate"}>{DOWNLOAD_NAME}</span>
                    </span>
                    <a
                        href={RESUME_PATH}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"Open the resume in a new tab"}
                        className={buttonVariants({variant: "ghost", size: "icon"})}
                    >
                        <ExternalLink/>
                    </a>
                </figcaption>

                {/* Shaped like an A4 page */}
                <object
                    data={RESUME_PATH}
                    type={"application/pdf"}
                    aria-label={"Ethan Dankiw's resume"}
                    className={"block aspect-[1/1.414] w-full"}
                >
                    {/* Shown where the browser cannot display a PDF, as on many phones */}
                    <div className={"flex h-full flex-col items-center justify-center gap-4 p-6 text-center"}>
                        <FileText aria-hidden={true} className={"size-12 text-muted-foreground"}/>
                        <p className={"text-muted-foreground"}>The preview is not available in this browser.</p>
                        <a
                            href={RESUME_PATH}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            className={cn(buttonVariants({variant: "outline", size: "lg"}))}
                        >
                            Open the PDF
                        </a>
                    </div>
                </object>
            </figure>
        </section>
    )
}
