import {ReactNode} from "react";
import {ExternalLink, FileText} from "lucide-react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {DOWNLOAD_NAME, RESUME_PATH} from "@/presentation/ui/resume/resume-file";

/** Draw the resumé itself */
export default function ResumeContent(): ReactNode {
    return (
        // Document Viewer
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
                    aria-label={"Open the resumé in a new tab"}
                    className={buttonVariants({variant: "ghost", size: "icon"})}
                >
                    <ExternalLink/>
                </a>
            </figcaption>

            {/* Shaped like an A4 page */}
            <object
                data={RESUME_PATH}
                type={"application/pdf"}
                aria-label={"Ethan Dankiw's Resumé"}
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
    )
}
