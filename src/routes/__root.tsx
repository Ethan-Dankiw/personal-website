/// <reference types="vite/client" />
import {createRootRoute, HeadContent, Outlet, Scripts} from "@tanstack/react-router"
import type {ReactNode} from 'react'
import css from "../styles/app.css?url"

/**
 *
 */
export const Route = createRootRoute({
    //
    shellComponent: RootShell,

    //
    component: RootComponent,

    //
    errorComponent: () => <p>Error</p>,

    //
    notFoundComponent: () => <p>Not found</p>,

    //
    head: () => ({
        //
        meta: [
            {
                //
                charSet: "UTF-8"
            },
            {
                //
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            {
                //
                title: "Ethan Dankiw's Personal Website",
            },
        ],

        //
        links: [
            {
                //
                rel: 'stylesheet',
                href: css
            }
        ],
    })
})

/**
 *
 */
type RootShellProps = {
    children: ReactNode
}

/**
 *
 * @param props
 * @constructor
 */
function RootShell(props: Readonly<RootShellProps>): ReactNode {
    // Reason: Title is already inside the route properties
    // noinspection HtmlRequiredTitleElement
    return (
        <html lang={"en"}>
        <head>
            <HeadContent/>
        </head>
        <body>
        <main>
            {props.children}
        </main>
        <Scripts/>
        </body>
        </html>
    )
}

/**
 *
 * @constructor
 */
function RootComponent(): ReactNode {
    return <Outlet/>
}