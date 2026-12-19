import {createFileRoute} from '@tanstack/react-router'
import ContactSection from "@/presentation/ui/contact/contact-section";
import {CONTACTS} from "@/infrastructure/static/contacts";
import {pageHead} from "@/presentation/tanstack/router/page-head";

export const Route = createFileRoute('/contact')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Contact | Ethan Dankiw",
        description: "Get in touch with Ethan Dankiw by email, LinkedIn or GitHub.",
        path: "/contact",
    }),
})

function RouteComponent() {
    return <ContactSection contacts={CONTACTS}/>
}
