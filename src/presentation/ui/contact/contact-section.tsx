import {ReactNode} from "react";
import ContactCard from "@/presentation/ui/contact/contact-card";
import type {Contact} from "@/domain/contact/contact";

type Props = {
    contacts: readonly Contact[]
}

/**
 * Draw the ways to get in touch
 */
export default function ContactSection(props: Readonly<Props>): ReactNode {
    return (
        <section className={"flex flex-col items-center gap-8 text-center"}>
            <h1 className={"text-4xl font-bold sm:text-6xl"}>Get in touch</h1>

            {/* Accent Rule */}
            <span aria-hidden={true} className={"h-1 w-16 rounded-full bg-tertiary-highlight"}/>

            <p className={"max-w-2xl text-muted-foreground"}>
                Have a question about one of my projects, or an opportunity you want to talk about? Pick whichever
                suits you.
            </p>

            <ul className={"grid w-full grid-cols-1 gap-8 md:grid-cols-3"}>
                {props.contacts.map(contact => (
                    <li key={contact.kind} className={"flex"}>
                        <ContactCard contact={contact}/>
                    </li>
                ))}
            </ul>
        </section>
    )
}
