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
    const env = loadEnv(mode, process.cwd())
    const siteUrl = env.VITE_SITE_URL?.replace(/\/$/, "") || undefined

    // A project site on GitHub Pages is served below its repository name, so it needs a base path such as `/personal-website/`
    const base = `/${(env.VITE_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "")}/`.replace("//", "/")

    return {
        base,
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
                    // Pre-rendering needs to know it too, so the pages and the sitemap are not prefixed twice
                    basepath: base.replace(/\/$/, ""),
                    entry: "presentation/tanstack/router/router.tsx",
                    routesDirectory: "presentation/tanstack/router/routes",
                    generatedRouteTree: "presentation/tanstack/router/route-tree.gen.ts"
                },
                // Write the not found page where static hosts look for it
                pages: [
                    {path: "/404", prerender: {enabled: true, outputPath: "/404.html"}, sitemap: {exclude: true}}
                ],
                ...(siteUrl && {sitemap: {host: new URL(siteUrl).origin}}),
                prerender: {
                    // Switch to true to enable pre-rendering
                    enabled: true,

                    // Disable if you need pages to be at `/page.html` instead of `/page/index.html`
                    autoSubfolderIndex: false,

                    // Off, as every page is linked from the home page and found by crawling, which also adds the base path that discovery leaves out
                    autoStaticPathsDiscovery: false,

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

                    // Skip the documents that are linked to, which are not pages, and keep them out of the sitemap
                    filter: page => {
                        if (!page.path.endsWith(".pdf")) {
                            return true
                        }

                        Object.assign(page, {sitemap: {exclude: true}})
                        return false
                    },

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
