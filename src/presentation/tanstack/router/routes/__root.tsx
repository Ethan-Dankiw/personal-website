/// <reference types="vite/client" />
import {createRootRoute, HeadContent, Outlet, Scripts} from "@tanstack/react-router"
import type {ReactNode} from 'react'
import css from "@/presentation/styles/app.css?url"
import SiteHeader from "@/presentation/ui/layout/site-header";
import SiteFooter from "@/presentation/ui/layout/site-footer";
import NotFoundComponent from "@/presentation/ui/layout/not-found-component";
import ErrorComponent from "@/presentation/ui/layout/error-component";

/**
 *
 */
export const Route = createRootRoute({
    //
    shellComponent: RootShell,

    //
    component: RootComponent,

    //
    notFoundComponent: () => <NotFoundComponent />,

    //
    errorComponent: (props) => <ErrorComponent {...props} />,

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
        <html lang={"en"} className={"dark"}>
        <head>
            <HeadContent/>
        </head>
        <body className={"flex min-h-screen flex-col"}>
        {props.children}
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
    return (
        <>
            {/* Page Header */}
            <SiteHeader />

            {/* Page Contents */}
            <main className={"mx-auto w-full max-w-3xl flex-1 px-4 py-16"}>
                <Outlet/>
            </main>

            {/* Page Footer */}
            <SiteFooter />
        </>
    )
}