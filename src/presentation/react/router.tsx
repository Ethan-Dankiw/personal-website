// src/router.tsx
import {createRouter} from '@tanstack/react-router'
import {routeTree} from './route-tree.gen'

export function getRouter() {
    return createRouter({
        routeTree,
        defaultPreload: "intent",
        defaultPreloadDelay: 100,
        scrollRestoration: true,
    })
}