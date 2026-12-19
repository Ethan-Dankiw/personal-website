import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import {ACTIVE_UNDERLINE, ANIMATED_UNDERLINE} from "@/presentation/ui/layout/link-styles";
import {ThemeMenu} from "@/presentation/ui/theme/theme-menu";


/**
 *
 */
export const HEADER_LINK = cn(buttonVariants({variant: "link"}), "text-primary-link", "text-base", ANIMATED_UNDERLINE);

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
                <section className={"flex items-center gap-1 sm:gap-2"}>
                    <nav>
                        <ul className={"flex flex-wrap gap-0 text-sm sm:gap-2"}>
                            <li>
                                <Link to={"/"} activeOptions={{exact: true}} className={cn(HEADER_LINK, ACTIVE_UNDERLINE)}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to={"/projects"} activeOptions={{exact: true}} className={cn(HEADER_LINK, ACTIVE_UNDERLINE)}>
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link to={"/resume"} activeOptions={{exact: true}} className={cn(HEADER_LINK, "text-secondary-link", ACTIVE_UNDERLINE)}>
                                    Resume
                                </Link>
                            </li>
                            <li>
                                <Link to={"/contact"} activeOptions={{exact: true}} className={cn(HEADER_LINK, "text-tertiary-link", ACTIVE_UNDERLINE)}>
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