// src/router.tsx
import {createRouter} from '@tanstack/react-router'
import {routeTree} from './route-tree.gen'
import ErrorComponent from "@/presentation/ui/layout/error-component";
import NotFoundComponent from "@/presentation/ui/layout/not-found-component";

export function getRouter() {
    return createRouter({
        routeTree,
        defaultNotFoundComponent: () => <NotFoundComponent />,
        defaultErrorComponent: (props) => <ErrorComponent {...props} />,
        defaultPreload: "intent",
        defaultPreloadDelay: 100,
        scrollRestoration: true,
    })
}