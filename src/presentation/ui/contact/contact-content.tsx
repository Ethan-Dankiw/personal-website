import {ReactNode} from "react";
import ContactCard from "@/presentation/ui/contact/contact-card";
import type {Contact} from "@/domain/contact/contact";

type Props = {
    contacts: readonly Contact[]
}

/** Draw the ways to get in touch */
export default function ContactContent(props: Readonly<Props>): ReactNode {
    return (
        <ul className={"min-w-0 space-y-6"}>
            {props.contacts.map(contact => (
                <li key={contact.kind}>
                    <ContactCard contact={contact}/>
                </li>
            ))}
        </ul>
    )
}
