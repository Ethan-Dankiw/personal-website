import {createFileRoute} from '@tanstack/react-router'
import ContactPage from "@/presentation/ui/contact/contact-page";
import {CONTACTS} from "@/infrastructure/static/contacts";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {contactData} from "@/presentation/tanstack/router/structured-data";

export const Route = createFileRoute('/contact')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Contact | Ethan Dankiw",
        description: "Get in touch with Ethan Dankiw by email, LinkedIn or GitHub.",
        path: "/contact",
        structuredData: contactData(CONTACTS),
    }),
})

function RouteComponent() {
    return <ContactPage contacts={CONTACTS}/>
}
