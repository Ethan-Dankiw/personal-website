/** Represents the address the site is served from, which is only known once it is deployed */
export const SITE_URL: string | undefined = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "") || undefined

/** Represents what a page says about itself to browsers, search engines and link previews */
type Page = {
    readonly title: string;
    readonly description: string;
    /** The path of the page, starting with a slash */
    readonly path: string;
    /** What the page holds, described in the schema.org vocabulary */
    readonly structuredData?: object;
}

/** Represents the text describing the link preview image */
const PREVIEW_ALT = "Ethan Dankiw, Software Developer working in Rust, TypeScript and Java"

/** Describe a page in the head of the document */
export function pageHead(page: Page) {
    const address = SITE_URL && `${SITE_URL}${page.path}`
    const image = SITE_URL && `${SITE_URL}/preview.png`

    return {
        meta: [
            {title: page.title},
            {name: "description", content: page.description},
            {name: "robots", content: "index, follow, max-image-preview:large"},
            {property: "og:type", content: "website"},
            {property: "og:locale", content: "en_AU"},
            {property: "og:site_name", content: "Ethan Dankiw"},
            {property: "og:title", content: page.title},
            {property: "og:description", content: page.description},
            {name: "twitter:title", content: page.title},
            {name: "twitter:description", content: page.description},
            // Previews need full addresses, so these are left out until the address is known
            ...(address && image ? [
                {property: "og:url", content: address},
                {property: "og:image", content: image},
                {property: "og:image:type", content: "image/png"},
                {property: "og:image:width", content: "1200"},
                {property: "og:image:height", content: "630"},
                {property: "og:image:alt", content: PREVIEW_ALT},
                {name: "twitter:card", content: "summary_large_image"},
                {name: "twitter:url", content: address},
                {name: "twitter:image", content: image},
                {name: "twitter:image:alt", content: PREVIEW_ALT},
            ] : [{name: "twitter:card", content: "summary"}]),
            ...(page.structuredData ? [{"script:ld+json": page.structuredData}] : []),
        ],
        // Name the one true address, so copies and query strings are not indexed separately
        links: address ? [{rel: "canonical", href: address}] : [],
    }
}
