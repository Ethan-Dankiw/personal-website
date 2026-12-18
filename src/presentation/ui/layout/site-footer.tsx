import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";

/**
 *
 * @constructor
 */
export default function SiteFooter(): ReactNode {
    return (
        <footer className={"border-t"}>
            <div className={"mx-auto max-w-4xl w-full flex flex-col gap-8 items-center justify-between p-4"}>
                {/* Social Links */}
                <section>
                    <nav>
                        <ul className={"flex flex-row gap-4"}>
                            <li>
                                {/* GitHub Profile */}
                                <a
                                    href={"https://github.com/ethan-dankiw"}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={buttonVariants({variant: "link"})}
                                >
                                    GitHub
                                </a>
                            </li>
                            <li>
                                {/* LinkedIn Profile */}
                                <a
                                    href={"https://linkedin.com/in/ethan-dankiw"}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={buttonVariants({variant: "link"})}
                                >
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </nav>
                </section>

                {/* Additional Links and Information */}
                <section>
                    <nav>
                        {/* Legal Links */}
                        <ul className={"flex flex-row gap-4"}>
                            <li>
                                {/* Legal */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Legal
                                </Link>
                            </li>
                            <li>
                                {/* Terms & Conditions */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                {/* Privacy Policy */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                {/* Cookies */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Cookies
                                </Link>
                            </li>
                        </ul>

                        {/* TODO */}
                        {/* Useful Links */}
                    </nav>
                </section>

                {/* Copyright Information */}
                <section>
                    <div className={"flex flex-row gap-8 text-muted-foreground"}>
                        <p>Copyright &copy; 2026 Ethan Dankiw</p>
                        <p>All rights reserved</p>
                    </div>
                </section>
            </div>
        </footer>
    )
}