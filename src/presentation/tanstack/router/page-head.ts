/** Represents the address the site is served from, which is only known once it is deployed */
const SITE_URL: string | undefined = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "")

/** Represents what a page says about itself to browsers, search engines and link previews */
type Page = {
    readonly title: string;
    readonly description: string;
    /** The path of the page, starting with a slash */
    readonly path: string;
}

/** Describe a page in the head of the document */
export function pageHead(page: Page) {
    return {
        meta: [
            {title: page.title},
            {name: "description", content: page.description},
            {property: "og:type", content: "website"},
            {property: "og:site_name", content: "Ethan Dankiw"},
            {property: "og:title", content: page.title},
            {property: "og:description", content: page.description},
            {name: "twitter:title", content: page.title},
            {name: "twitter:description", content: page.description},
            // Previews need full addresses, so these are left out until the address is known
            ...(SITE_URL ? [
                {property: "og:url", content: `${SITE_URL}${page.path}`},
                {property: "og:image", content: `${SITE_URL}/preview.png`},
                {property: "og:image:width", content: "1200"},
                {property: "og:image:height", content: "630"},
                {name: "twitter:card", content: "summary_large_image"},
                {name: "twitter:url", content: `${SITE_URL}${page.path}`},
                {name: "twitter:image", content: `${SITE_URL}/preview.png`},
            ] : []),
        ],
    }
}
