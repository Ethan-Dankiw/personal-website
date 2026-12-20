// src/router.tsx
import {createRouter} from '@tanstack/react-router'
import {routeTree} from './route-tree.gen'
import ErrorComponent from "@/presentation/ui/layout/error-component";
import NotFoundComponent from "@/presentation/ui/layout/not-found-component";
import {routerBasepath} from "@/presentation/public-path";

export function getRouter() {
    return createRouter({
        routeTree,
        // Where the site is served from, as it is not at the root on GitHub Pages
        basepath: routerBasepath(),
        defaultNotFoundComponent: () => <NotFoundComponent />,
        defaultErrorComponent: (props) => <ErrorComponent {...props} />,
        defaultPreload: "intent",
        defaultPreloadDelay: 100,
        scrollRestoration: true,
    })
}