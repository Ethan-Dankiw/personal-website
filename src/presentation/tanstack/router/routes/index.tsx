import {createFileRoute} from '@tanstack/react-router'
import HomeHeroSection from "@/presentation/ui/home/hero-section";
import {pageHead} from "@/presentation/tanstack/router/page-head";

export const Route = createFileRoute('/')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Ethan Dankiw | Software Developer",
        description: "Honours level software developer working mostly in Rust, TypeScript and Java.",
        path: "/",
    }),
})

function RouteComponent() {
    return (
        <HomeHeroSection />
    )
}
