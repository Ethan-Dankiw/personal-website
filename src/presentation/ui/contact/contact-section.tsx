import {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {FileText, PanelsTopLeft} from "lucide-react";
import {buttonVariants} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";
import ContactCard from "@/presentation/ui/contact/contact-card";
import type {Contact} from "@/domain/contact/contact";

type Props = {
    contacts: readonly Contact[]
}

/**
 * Draw the ways to get in touch beside an introduction to them
 */
export default function ContactSection(props: Readonly<Props>): ReactNode {
    return (
        <section className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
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

            <ul className={"min-w-0 space-y-6"}>
                {props.contacts.map(contact => (
                    <li key={contact.kind}>
                        <ContactCard contact={contact}/>
                    </li>
                ))}
            </ul>
        </section>
    )
}
