/// <reference types="vite/client" />
import {createRootRoute, HeadContent, Link, Outlet, Scripts} from "@tanstack/react-router"
import type {ReactNode} from 'react'
import css from "../../../styles/app.css?url"
import {buttonVariants} from "@/components/ui/button";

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
        <body className={"h-screen w-screen"}>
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
            <header className={"border-b"}>
                <div className={"mx-auto max-w-3xl w-full flex items-center justify-between p-4"}>
                    {/* Page Name and Links to Home Page */}
                    <section>
                        <Link to={"/"} className={buttonVariants({variant: "link"})}>
                            Ethan Dankiw
                        </Link>
                    </section>

                    {/* Page Navigation Links */}
                    <section>
                        <nav>
                            <ul className={"flex gap-2 text-sm text-muted-foreground"}>
                                <li>
                                    <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                        Projects
                                    </Link>
                                </li>
                                <li>
                                    <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </section>
                </div>
            </header>

            {/* Page Contents */}
            <main>
                <Outlet/>
            </main>

            {/* Page Footer */}
            <footer>
                {/* Social Links */}
                <section>
                    <nav>
                        <ul>
                            <li>
                                {/* GitHub Profile */}
                                <a
                                    href={"https://github.com/ethan-dankiw"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={buttonVariants({variant: "link"})}
                                >
                                    GitHub
                                </a>
                            </li>
                            <li>
                                {/* LinkedIn Profile */}
                                <a
                                    href={"https://linkedin.com/in/ethan-dankiw"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={buttonVariants({variant: "link"})}
                                >
                                    LinkedIn
                                </a>
                            </li>
                        </ul>
                    </nav>
                </section>

                {/* Copyright Information and Useful Links */}
                <section>
                    <nav>
                        {/* Legal Links */}
                        <ul>
                            <li>
                                {/* Terms & Conditions */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                {/* Privacy Policy */}
                                <Link to={"/"} className={buttonVariants({variant: "link"})}>
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>

                        {/* TODO */}
                        {/* Useful Links */}
                    </nav>
                    <div>
                        {/* Copyright Information */}
                        <p>Copyright &copy; 2026 Ethan Dankiw</p>
                        <p>All rights reserved</p>
                    </div>
                </section>
            </footer>
        </>
    )
}