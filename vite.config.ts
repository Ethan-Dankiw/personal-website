import {defineConfig, loadEnv, type Plugin} from 'vite'
import {tanstackStart} from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import {devtools} from "@tanstack/devtools-vite";

/** Write `robots.txt` during the build, as it names the sitemap by its full address */
function robots(siteUrl: string | undefined): Plugin {
    return {
        name: "robots-txt",
        applyToEnvironment: environment => environment.name === "client",
        generateBundle() {
            const sitemap = siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ""

            this.emitFile({type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${sitemap}`})
        }
    }
}

export default defineConfig(({mode}) => {
    // The address is only known once deployed, and the sitemap is skipped without it
    const siteUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL?.replace(/\/$/, "") || undefined

    return {
        server: {
            port: 3000,
        },
        resolve: {
            tsconfigPaths: true,
        },
        plugins: [
            devtools(),
            tanstackStart({
                router: {
                    entry: "presentation/tanstack/router/router.tsx",
                    routesDirectory: "presentation/tanstack/router/routes",
                    generatedRouteTree: "presentation/tanstack/router/route-tree.gen.ts"
                },
                // Write the not found page where static hosts look for it
                pages: [
                    {path: "/404", prerender: {enabled: true, outputPath: "/404.html"}, sitemap: {exclude: true}}
                ],
                ...(siteUrl && {sitemap: {host: siteUrl}}),
                prerender: {
                    // Switch to true to enable prerendering
                    enabled: true,

                    // Disable if you need pages to be at `/page.html` instead of `/page/index.html`
                    autoSubfolderIndex: false,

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

                    // Skip the documents that are linked to, which are not pages
                    filter: ({path}) => !path.endsWith(".pdf"),

                    // Fail if an error occurs during pre-rendering
                    failOnError: true,

                    // Callback when page is successfully rendered
                    onSuccess: ({page}) => {
                        console.log(`Statically Pre-rendered: \"${page.path}\"`)
                    },
                }
            }),
            viteReact(),
            tailwindcss(),
            robots(siteUrl)
        ],
        environments: {
            client: {
                build: {
                    rolldownOptions: {
                        output: {
                            codeSplitting: {
                                groups: [
                                    {
                                        name: "react",
                                        test: /node_modules[\\/](react|react-dom|scheduler)/
                                    },
                                    {
                                        name: "ui",
                                        test: /node_modules[\\/](@base-ui|@floating-ui|lucide-react|class-variance-authority|cn)[\\/]/
                                    },
                                ]
                            }
                        }
                    }
                }
            }
        }
    }
})
