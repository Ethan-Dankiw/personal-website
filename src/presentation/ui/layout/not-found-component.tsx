import {ReactNode} from "react";

export default function NotFoundComponent(): ReactNode {
    return (
        <div className={"flex flex-col items-center gap-8 text-center"}>
            <h1 className={"text-4xl sm:text-6xl font-bold"}>
                Not Found
            </h1>
            {/* Accent Rule */}
            <span aria-hidden={true} className={"h-1 w-16 rounded-full bg-tertiary-highlight"}/>
            <p className={"text-muted-foreground max-w-2xl"}>
                Unfortunately the page you were looking for was not found.
                Unless you were looking for this page, in which case, you have found it!
            </p>
        </div>
    )
}