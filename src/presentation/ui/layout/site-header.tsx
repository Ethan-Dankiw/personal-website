import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {ThemeMenu} from "@/presentation/ui/theme/theme-menu";


/**
 *
 */
export const HEADER_LINK = cn(buttonVariants({variant: "link"}), "text-primary-link", "text-base");

/**
 *
 * @constructor
 */
export default function SiteHeader(): ReactNode {
    return (
        <header className={"border-b-2 bg-background"}>
            <div className={"mx-auto max-w-6xl w-full flex flex-row flex-wrap items-center justify-between gap-2 p-4"}>
                {/* Page Name and Links to Home Page */}
                <section>
                    <Link to={"/"} className={cn(HEADER_LINK, "text-xl font-bold text-foreground")}>
                        Ethan Dankiw
                    </Link>
                </section>

                {/* Page Navigation Links */}
                <section className={"flex items-center gap-2"}>
                    <nav>
                        <ul className={"flex gap-2 text-sm"}>
                            <li>
                                <Link to={"/"} className={HEADER_LINK}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to={"/projects"} className={HEADER_LINK}>
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link to={"/contact"} className={cn(HEADER_LINK, "text-secondary-link")}>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Theme Choice */}
                    <ThemeMenu/>
                </section>
            </div>
        </header>
    )
}