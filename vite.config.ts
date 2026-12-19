import {defineConfig} from 'vite'
import {tanstackStart} from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react-swc'
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    server: {
        port: 3000,
    },
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        tanstackStart({
            router: {
                entry: "presentation/tanstack/router/router.tsx",
                routesDirectory: "presentation/tanstack/router/routes",
                generatedRouteTree: "presentation/tanstack/router/route-tree.gen.ts"
            },
            prerender: {
                // Switch to true to enable prerendering
                enabled: true,

                // Disable if you need pages to be at `/page.html` instead of `/page/index.html`
                autoSubfolderIndex: true,

                // If disabled, only the root path or the paths defined in the pages config will be prerendered
                autoStaticPathsDiscovery: true,

                // How many prerender jobs to run at once
                concurrency: 14,

                // Whether to extract links from the HTML and prerender them also
                crawlLinks: true,

                // Number of times to retry a failed prerender job
                retryCount: 2,

                // Delay between retries in milliseconds
                retryDelay: 1000,

                // Maximum number of redirects to follow during pre-rendering
                maxRedirects: 5,

                // Fail if an error occurs during pre-rendering
                failOnError: true,

                // Callback when page is successfully rendered
                onSuccess: ({page}) => {
                    console.log(`Statically Pre-rendered: \"${page.path}\"`)
                },
            }
        }),
        viteReact(),
        tailwindcss()
    ],
})