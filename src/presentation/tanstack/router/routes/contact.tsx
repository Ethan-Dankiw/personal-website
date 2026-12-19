import {createFileRoute} from '@tanstack/react-router'
import ContactSection from "@/presentation/ui/contact/contact-section";
import {CONTACTS} from "@/infrastructure/static/contacts";

export const Route = createFileRoute('/contact')({
    component: RouteComponent,
})

function RouteComponent() {
    return <ContactSection contacts={CONTACTS}/>
}
