import {ReactNode} from "react";

/** Draw the heading of the projects page */
export default function ProjectIntroduction(): ReactNode {
    return (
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
        </div>
    )
}
