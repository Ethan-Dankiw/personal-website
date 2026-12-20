import {createFileRoute} from '@tanstack/react-router'
import HomeHeroSection from "@/presentation/ui/home/hero-section";
import {pageHead} from "@/presentation/tanstack/router/page-head";
import {profileData} from "@/presentation/tanstack/router/structured-data";
import {CONTACTS} from "@/infrastructure/static/contacts";

export const Route = createFileRoute('/')({
    component: RouteComponent,
    head: () => pageHead({
        title: "Ethan Dankiw | Software Developer",
        description: "Honours level software developer working mostly in Rust, TypeScript and Java.",
        path: "/",
        structuredData: profileData(CONTACTS),
    }),
})

function RouteComponent() {
    return (
        <HomeHeroSection />
    )
}
