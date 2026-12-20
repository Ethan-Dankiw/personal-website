import {createFileRoute} from '@tanstack/react-router'
import NotFoundComponent from "@/presentation/ui/layout/not-found-component";

/** Pre-rendered to `404.html`, which static hosts serve for an address that does not exist */
export const Route = createFileRoute('/404')({
    component: RouteComponent,
    head: () => ({
        meta: [
            {title: "Not Found | Ethan Dankiw"},
            // Keep the page itself out of search results
            {name: "robots", content: "noindex"},
        ],
    }),
})

function RouteComponent() {
    return <NotFoundComponent/>
}
