import {createFileRoute} from '@tanstack/react-router'
import ContactSection from "@/presentation/ui/contact/contact-section";

export const Route = createFileRoute('/contact')({
    component: RouteComponent,
})

function RouteComponent() {
    return <ContactSection />
}
