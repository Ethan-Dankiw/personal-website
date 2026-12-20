import {ReactNode} from "react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import GithubIcon from "@/presentation/ui/icons/github-icon";
import LinkedinIcon from "@/presentation/ui/icons/linkedin-logo";
import {Mail} from "lucide-react";
import {ANIMATED_UNDERLINE} from "@/presentation/ui/layout/link-styles";
import type {Contact, ContactKind} from "@/domain/contact/contact";

/** Represents the order the contacts are shown in the footer */
const SOCIAL_ORDER: readonly ContactKind[] = ["github", "linkedin", "email"]

/** Represents the icon drawn beside each kind of contact */
const ICONS: Record<ContactKind, ReactNode> = {
    github: <GithubIcon/>,
    linkedin: <LinkedinIcon/>,
    email: <Mail/>,
}

type Props = {
    contacts: readonly Contact[]
}

/**
 *
 */
export const FOOTER_LINK = cn(buttonVariants({variant: "link"}), "text-footer-foreground", "text-base", ANIMATED_UNDERLINE)

/**
 *
 * @param props
 * @constructor
 */
export default function SiteFooter(props: Readonly<Props>): ReactNode {
    return (
        <footer className={"border-t-2 border-primary-border"}>
            <div className={"flex w-full flex-col"}>
                {/* Social Links */}
                <section className={"flex justify-center bg-footer-1 dark:bg-footer-2 p-4 w-full"}>
                    <nav aria-label={"Contact links"}>
                        <ul className={"flex flex-row flex-wrap justify-center gap-4 pointer-coarse:gap-1"}>
                            {SOCIAL_ORDER.flatMap(kind => props.contacts.filter(contact => contact.kind === kind)).map(contact => (
                                <li key={contact.kind}>
                                    <a
                                        href={contact.link}
                                        // An email link opens the mail program, so it needs no new tab
                                        {...(contact.kind !== "email" && {target: "_blank", rel: "noopener noreferrer"})}
                                        className={FOOTER_LINK}
                                    >
                                        {ICONS[contact.kind]}
                                        {/* Tells the two identical usernames apart when read aloud */}
                                        <span className={"sr-only"}>{contact.name}: </span>
                                        <span>{contact.handle}</span>
                                        {contact.kind !== "email" && <span className={"sr-only"}> (opens in a new tab)</span>}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </section>

                {/* Copyright Information */}
                <section className={"flex justify-center bg-footer-2 dark:bg-footer-3 p-4 w-full"}>
                    <div className={"flex flex-row flex-wrap justify-center gap-x-8 text-center text-sm text-footer-foreground sm:text-base"}>
                        <p>Copyright &copy; 2026 Ethan Dankiw</p>
                        <p>All rights reserved</p>
                    </div>
                </section>
            </div>
        </footer>
    )
}