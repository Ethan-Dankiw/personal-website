import {createFileRoute} from '@tanstack/react-router'

export const Route = createFileRoute('/error')({
    component: RouteComponent,
    loader: () => {
        throw new Error("simulated error")
    }
})

function RouteComponent() {
    return <div>Hello "/error"!</div>
}
