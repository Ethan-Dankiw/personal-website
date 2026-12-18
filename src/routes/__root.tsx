import {createRootRoute, HeadContent, Outlet, Scripts} from "@tanstack/react-router"
import type {ReactNode} from 'react'

/**
 *
 */
export const Route = createRootRoute({
    //
    shellComponent: RootDOM,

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
        ]
    })
})

/**
 *
 */
type Props = {
    children: ReactNode
}

/**
 *
 */
function RootDOM(props: Readonly<Props>): ReactNode {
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