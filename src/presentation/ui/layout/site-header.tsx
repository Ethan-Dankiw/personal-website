import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";

/**
 *
 * @constructor
 */
export default function SiteHeader(): ReactNode {
    return (
        <header className={"border-b"}>
            <div className={"mx-auto max-w-3xl w-full flex flex-row items-center justify-between p-4"}>
                {/* Page Name and Links to Home Page */}
                <section>
                    <Link to={"/"} className={cn("text-base! font-bold!", buttonVariants({variant: "link"}))}>
                        Ethan Dankiw
                    </Link>
                </section>

                {/* Page Navigation Links */}
                <section>
                    <nav>
                        <ul className={"flex gap-2 text-sm text-muted-foreground"}>
                            <li>
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </section>
            </div>
        </header>
    )
}