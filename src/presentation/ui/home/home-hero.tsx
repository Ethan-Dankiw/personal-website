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
                Honours level software developer working in Rust, TypeScript and Java.
                Building tools for Linux and the browser, focusing on quality of life features to improve the user experience.
            </p>
            <p className={"text-muted-foreground max-w-2xl"}>
                I specialise in writing code that is designed properly not quickly, and strive for future maintainability,
                user friendliness and safeguards to catch errors before deployment.
            </p>
        </div>
    )
}
