import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";
import {Mail} from "lucide-react";
import {ANIMATED_UNDERLINE} from "@/presentation/ui/layout/link-styles";

/**
 *
 */
export const FOOTER_LINK = cn(buttonVariants({variant: "link"}), "text-footer-foreground", "text-base", ANIMATED_UNDERLINE)

/**
 *
 * @constructor
 */
export default function SiteFooter(): ReactNode {
    return (
        <footer className={"border-t-2 border-primary-border"}>
            <div className={"flex w-full flex-col"}>
                {/* Social Links */}
                <section className={"flex justify-center bg-footer-1 p-4 w-full"}>
                    <nav>
                        <ul className={"flex flex-row flex-wrap justify-center gap-4"}>
                            <li>
                                {/* GitHub Profile */}
                                <a
                                    href={"https://github.com/ethan-dankiw"}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={FOOTER_LINK}
                                >
                                    <GithubIcon/>
                                    <span>ethan-dankiw</span>
                                </a>
                            </li>
                            <li>
                                {/* LinkedIn Profile */}
                                <a
                                    href={"https://linkedin.com/in/ethan-dankiw"}
                                    target={"_blank"}
                                    rel={"noopener noreferrer"}
                                    className={FOOTER_LINK}
                                >
                                    <LinkedinIcon/>
                                    <span>ethan-dankiw</span>
                                </a>
                            </li>
                            <li>
                                {/* Email */}
                                <a
                                    href={"mailto:ethan.dankiw@protonmail.com"}
                                    className={FOOTER_LINK}
                                >
                                    <Mail/>
                                    <span>ethan.dankiw@protonmail.com</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </section>

                {/* Additional Links and Information */}
                {/*<section className={"flex justify-center bg-primary/60 p-4 w-full"}>*/}
                <section className={"flex justify-center bg-footer-2 p-4 w-full"}>
                    <nav>
                        {/* Legal Links */}
                        <ul className={"flex flex-row flex-wrap justify-center gap-4"}>
                            <li>
                                {/* Legal */}
                                <Link to={"/"} className={FOOTER_LINK}>
                                    Legal
                                </Link>
                            </li>
                            <li>
                                {/* Terms & Conditions */}
                                <Link to={"/"} className={FOOTER_LINK}>
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                {/* Privacy Policy */}
                                <Link to={"/"} className={FOOTER_LINK}>
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                {/* Cookies */}
                                <Link to={"/"} className={FOOTER_LINK}>
                                    Cookies
                                </Link>
                            </li>
                        </ul>

                        {/* TODO */}
                        {/* Useful Links */}
                    </nav>
                </section>

                {/* Copyright Information */}
                <section className={"flex justify-center bg-footer-3 p-4 w-full"}>
                    <div className={"flex flex-row flex-wrap justify-center gap-x-8 text-footer-foreground"}>
                        <p>Copyright &copy; 2026 Ethan Dankiw</p>
                        <p>All rights reserved</p>
                    </div>
                </section>
            </div>
        </footer>
    )
}