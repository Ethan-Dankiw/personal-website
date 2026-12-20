import {ReactNode} from "react";

/** Draw the introduction shown at the top of the home page */
export default function HomeHero(): ReactNode {
    return (
        // Personal Information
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
    )
}
