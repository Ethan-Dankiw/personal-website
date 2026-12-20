import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {FileText, PanelsTopLeft} from "lucide-react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";

/** Draw what the contact page is for, with the ways to read further */
export default function ContactIntroduction(): ReactNode {
    return (
        <aside className={"space-y-6"}>
            <div className={"space-y-4"}>
                <h1 className={"text-4xl font-bold"}>Get in touch</h1>

                {/* Accent Rule */}
                <span aria-hidden={true} className={"block h-1 w-16 rounded-full bg-tertiary-highlight"}/>

                <p className={"text-muted-foreground"}>
                    Have a question about one of my projects, or an opportunity you want to talk about? Pick
                    whichever suits you.
                </p>
            </div>

            {/* Where to go after reading */}
            <nav aria-label={"Related pages"} className={"space-y-2 border-t-2 border-muted pt-6"}>
                <p className={"text-sm text-muted-foreground"}>Want to know more?</p>
                <Link to={"/projects"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                    <PanelsTopLeft/>
                    <span>See my projects</span>
                </Link>
                <Link to={"/resume"} className={cn(buttonVariants({variant: "ghost"}), "w-full justify-start gap-2")}>
                    <FileText/>
                    <span>Read my resumé</span>
                </Link>
            </nav>
        </aside>
    )
}
