import {describe, expect, it} from "vitest"
import {existsSync} from "node:fs"
import {PROJECTS} from "@/infrastructure/static/projects"


describe("static projects content", () => {
    /** Test that no two projects share an identifier, which lists use as a key */
    it("test_projects_content_with_any_identifier_and_expect_single_entry", () => {
        // Collect the identifiers
        const identifiers = PROJECTS.map(project => project.identifier)

        // Removing duplicates removes nothing
        expect(new Set(identifiers).size).toBe(identifiers.length)
    })

    /** Test that every screenshot points at a file that will be served */
    it("test_projects_content_with_any_screenshot_and_expect_existing_file", () => {
        // Collect the pictures, whether a project has one or many
        const sources = PROJECTS.flatMap(project => project.image ?? []).map(screenshot => screenshot.source)

        // Find those missing from the public folder
        const missing = sources.filter(source => !existsSync(`public${source}`))

        expect(missing).toEqual([])
    })

    /** Test that every project link uses a secure address */
    it("test_projects_content_with_any_link_and_expect_secure_address", () => {
        // Collect the links, which private projects do not have
        const links = PROJECTS.flatMap(project => project.link ?? [])

        // Each one begins with the secure scheme
        expect(links.filter(link => !link.startsWith("https://"))).toEqual([])
    })
})
