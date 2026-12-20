import {ReactNode} from "react";
import ContactIntroduction from "@/presentation/ui/contact/contact-introduction";
import ContactContent from "@/presentation/ui/contact/contact-content";
import type {Contact} from "@/domain/contact/contact";

type Props = {
    contacts: readonly Contact[]
}

/** Draw the contact page */
export default function ContactPage(props: Readonly<Props>): ReactNode {
    return (
        <section className={"grid items-start gap-10 lg:grid-cols-[18rem_1fr]"}>
            <ContactIntroduction/>
            <ContactContent contacts={props.contacts}/>
        </section>
    )
}
