import {createFileRoute} from '@tanstack/react-router'

export const Route = createFileRoute('/')({
    component: RouteComponent,
})

function RouteComponent() {
    // Hero Section
    return (
        <section>
            <h1></h1>
            <p></p>
        </section>
    )
}
