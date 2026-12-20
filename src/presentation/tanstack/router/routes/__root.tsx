/// <reference types="vite/client" />
import {createRootRoute, HeadContent, Outlet, ScriptOnce, Scripts, useLocation} from "@tanstack/react-router"
import {type ReactNode, useEffect, useRef} from 'react'
import font from "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url"
import css from "@/presentation/styles/app.css?url"
import SiteHeader from "@/presentation/ui/layout/site-header";
import SiteFooter from "@/presentation/ui/layout/site-footer";
import {CONTACTS} from "@/infrastructure/static/contacts";
import NotFoundComponent from "@/presentation/ui/layout/not-found-component";
import ErrorComponent from "@/presentation/ui/layout/error-component";
import {ThemeProvider} from "@/presentation/ui/theme/theme-provider";
import {getThemeScript} from "@/presentation/ui/theme/theme-script";
import {
    LocalStorageThemePreferenceStore,
    THEME_PREFERENCE_KEY,
} from "@/infrastructure/local-storage/local-storage-theme-preference-store";
import {TanStackDevtools} from "@tanstack/react-devtools";
import {TanStackRouterDevtools} from "@tanstack/react-router-devtools";

/** Represents the place the theme preference is kept, created once for the application */
const store = new LocalStorageThemePreferenceStore(() => window.localStorage);

/**
 *
 */
export const Route = createRootRoute({
    //
    shellComponent: RootShell,

    //
    component: RootComponent,

    //
    notFoundComponent: () => <NotFoundComponent/>,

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
                title: "Ethan Dankiw",
            },
            {
                //
                name: "author",
                content: "Ethan Dankiw",
            },
            {
                // Matches the page background, which browsers use to colour their own bars
                name: "theme-color",
                content: "#f7f4fd",
            },
        ],

        //
        links: [
            {
                // Fetch the font early, so the text does not change shape once it arrives
                rel: 'preload',
                as: 'font',
                type: 'font/woff2',
                href: font,
                crossOrigin: 'anonymous'
            },
            {
                //
                rel: 'stylesheet',
                href: css
            },
            {
                //
                rel: 'icon',
                type: 'image/svg+xml',
                href: '/favicon.svg'
            },
            {rel: 'icon', sizes: '48x48', href: '/favicon.ico'},
            {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'},
            {rel: 'manifest', href: '/site.webmanifest'}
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
        <html lang={"en-AU"} suppressHydrationWarning={true}>
        <head>
            <HeadContent/>
            {/* Colour the page before the first paint */}
            <ScriptOnce>{getThemeScript(THEME_PREFERENCE_KEY)}</ScriptOnce>
        </head>
        <body className={"flex min-h-screen flex-col"}>
        <ThemeProvider store={store}>
            {props.children}
            {import.meta.env.DEV && <TanStackDevtools plugins={[
                {
                    id: "tanstack-router-devtools",
                    name: "TanStack Router",
                    render: <TanStackRouterDevtools />
                }
            ]} />}
        </ThemeProvider>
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
    const path = useLocation({select: location => location.pathname})
    const previousPath = useRef(path)
    const main = useRef<HTMLElement>(null)

    // Move to the new page's contents after navigating, as a full page load would
    useEffect(() => {
        if (previousPath.current === path) return

        previousPath.current = path
        main.current?.focus({preventScroll: true})
    }, [path])

    return (
        <>
            {/* The first stop for keyboard users, shown only while focused */}
            <a
                href={"#main-content"}
                className={"sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"}
            >
                Skip to content
            </a>

            {/* Page Header */}
            <SiteHeader/>

            {/* Page Contents */}
            <main ref={main} id={"main-content"} tabIndex={-1} className={"mx-auto w-full max-w-6xl flex-1 px-4 py-16"}>
                <Outlet/>
            </main>

            {/* Page Footer */}
            <SiteFooter contacts={CONTACTS}/>
        </>
    )
}