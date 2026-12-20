import {ReactNode} from "react";
import HomeHero from "@/presentation/ui/home/home-hero";
import HomeContent from "@/presentation/ui/home/home-content";

/** Draw the home page */
export default function HomePage(): ReactNode {
    return (
        <section className={"space-y-8"}>
            <HomeHero/>
            <HomeContent/>
        </section>
    )
}
