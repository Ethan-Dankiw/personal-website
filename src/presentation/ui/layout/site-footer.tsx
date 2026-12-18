import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";

/**
 *
 * @constructor
 */
export default function SiteFooter(): ReactNode {
    return (
        <footer>
            {/* Social Links */}
            <section>
                <nav>
                    <ul>
                        <li>
                            {/* GitHub Profile */}
                            <a
                                href={"https://github.com/ethan-dankiw"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({variant: "link"})}
                            >
                                GitHub
                            </a>
                        </li>
                        <li>
                            {/* LinkedIn Profile */}
                            <a
                                href={"https://linkedin.com/in/ethan-dankiw"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({variant: "link"})}
                            >
                                LinkedIn
                            </a>
                        </li>
                    </ul>
                </nav>
            </section>

            {/* Copyright Information and Useful Links */}
            <section>
                <nav>
                    {/* Legal Links */}
                    <ul>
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
                    </ul>

                    {/* TODO */}
                    {/* Useful Links */}
                </nav>
                <div>
                    {/* Copyright Information */}
                    <p>Copyright &copy; 2026 Ethan Dankiw</p>
                    <p>All rights reserved</p>
                </div>
            </section>
        </footer>
    )
}