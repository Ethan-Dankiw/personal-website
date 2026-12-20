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
            <div className={"mx-auto max-w-6xl w-full flex flex-row flex-wrap items-center justify-between gap-x-2 px-4 py-2 sm:py-4"}>
                {/* Page Name, which links to the home page */}
                <section>
                    <Link to={"/"} className={cn(HEADER_LINK, "text-xl font-bold text-foreground")}>
                        Ethan Dankiw
                    </Link>
                </section>

                {/* Page Navigation Links, on a row of their own where the screen is narrow */}
                <nav aria-label={"Main"} className={"order-3 w-full sm:order-2 sm:ml-auto sm:w-auto"}>
                    <ul className={"grid grid-cols-3 justify-items-center text-sm sm:flex sm:gap-2"}>
                        <li>
                            <Link to={"/projects"} activeOptions={{exact: true}} className={cn(HEADER_LINK, ACTIVE_UNDERLINE)}>
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Link to={"/resume"} activeOptions={{exact: true}} className={cn(HEADER_LINK, "text-secondary-link", ACTIVE_UNDERLINE)}>
                                Resumé
                            </Link>
                        </li>
                        <li>
                            <Link to={"/contact"} activeOptions={{exact: true}} className={cn(HEADER_LINK, "text-tertiary-link", ACTIVE_UNDERLINE)}>
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Theme Choice, which stays beside the name on a narrow screen */}
                <section className={"order-2 flex sm:order-3"}>
                    <ThemeMenu/>
                </section>
            </div>
        </header>
    )
}