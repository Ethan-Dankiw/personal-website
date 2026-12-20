/** Describe where a file in the `public` folder is served from, which is below the base path when the site is not at the root of its address */
export function publicPath(path: string): string {
    // The base path always ends with a slash, so the slash on the path is dropped
    return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`
}

/** Describe the base path without its trailing slash, which is empty at the root, as the router expects */
export function routerBasepath(): string {
    return import.meta.env.BASE_URL.replace(/\/$/, "")
}
