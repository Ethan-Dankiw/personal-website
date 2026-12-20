import {afterEach, describe, expect, it, vi} from "vitest"

/** Represents a page to describe */
const PAGE = {title: "Projects", description: "Things I have built", path: "/projects"}

/** Load the module afresh, as if the site were served from the address */
async function load(address: string) {
    vi.resetModules()
    vi.stubEnv("VITE_SITE_URL", address)

    return (await import("@/presentation/tanstack/router/page-head")).pageHead
}

// Leave the environment as it was found
afterEach(() => void vi.unstubAllEnvs())

describe("page head description", () => {
    /** Test that a trailing slash on the address is not doubled */
    it("test_page_head_description_with_known_address_and_expect_canonical_link", async () => {
        // The address is read when the module loads
        const pageHead = await load("https://example.test/")

        expect(pageHead(PAGE).links).toEqual([{rel: "canonical", href: "https://example.test/projects"}])
    })

    /** Test that previews use full addresses once the address is known */
    it("test_page_head_description_with_known_address_and_expect_full_preview_addresses", async () => {
        const pageHead = await load("https://example.test")

        // Read the tags that were written
        const {meta} = pageHead(PAGE)

        expect(meta).toContainEqual({property: "og:image", content: "https://example.test/preview.png"})
        expect(meta).toContainEqual({name: "twitter:card", content: "summary_large_image"})
    })

    /** Test that nothing needing an address is written without one */
    it("test_page_head_description_with_unknown_address_and_expect_no_canonical_link", async () => {
        const pageHead = await load("")

        const {meta, links} = pageHead(PAGE)

        expect(links).toEqual([])
        expect(meta).toContainEqual({name: "twitter:card", content: "summary"})
        expect(JSON.stringify(meta)).not.toContain("og:image")
    })

    /** Test that structured data is passed on as a script entry */
    it("test_page_head_description_with_structured_data_and_expect_script_entry", async () => {
        const pageHead = await load("")

        // Describe a page that holds something
        const {meta} = pageHead({...PAGE, structuredData: {"@type": "ContactPage"}})

        expect(meta).toContainEqual({"script:ld+json": {"@type": "ContactPage"}})
    })
})
