import {createFileRoute} from '@tanstack/react-router'
import HomeHeroSection from "@/presentation/ui/home/hero-section";

export const Route = createFileRoute('/')({
    component: RouteComponent,
})

function RouteComponent() {
    return (
        <HomeHeroSection />
    )
}
