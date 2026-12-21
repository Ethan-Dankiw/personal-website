import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {FileText, Mail, PanelsTopLeft} from "lucide-react";

/** Draw the ways on from the home page */
export default function HomeContent(): ReactNode {
    return (
        // Calls to Action
        <div className={"flex flex-row flex-wrap justify-center gap-3 max-[22.5rem]:flex-col"}>
            {/* View Projects */}
            <Link to={"/projects"} className={cn(buttonVariants({variant: "default", size: "lg"}), "gap-2")}>
                <PanelsTopLeft/>
                <span>Projects</span>
            </Link>

            {/* View Resume */}
            <Link to={"/resume"} className={cn(buttonVariants({variant: "secondary", size: "lg"}), "gap-2")}>
                <FileText/>
                <span>Résumé</span>
            </Link>

            {/* Goto Contacts Page */}
            <Link to={"/contact"} className={cn(buttonVariants({variant: "tertiary", size: "lg"}), "gap-2")}>
                <Mail/>
                <span>Contact</span>
            </Link>
        </div>
    )
}
