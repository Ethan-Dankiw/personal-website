import {afterEach, describe, expect, it, vi} from "vitest"
import type {Contact} from "@/domain/contact/contact"
import type {Project} from "@/domain/projects/project"

/** Represents one contact with a profile and one without */
const CONTACTS: readonly Contact[] = [
    {kind: "email", name: "Email", handle: "me@example.test", purpose: "Mail", link: "mailto:me@example.test"},
    {kind: "github", name: "GitHub", handle: "me", purpose: "Code", link: "https://github.com/me"},
]

/** Represents a project with a public repository */
const PROJECT: Project = {
    identifier: "example",
    name: "Example",
    description: "An example",
    status: "completed",
    tags: [{name: "Rust", category: "language"}, {name: "Command line", category: "platform"}],
    link: "https://github.com/me/example",
}

/** Load the module afresh, as if the site were served from the address */
async function load(address: string) {
    vi.resetModules()
    vi.stubEnv("VITE_SITE_URL", address)

    return await import("@/presentation/tanstack/router/structured-data")
}

// Leave the environment as it was found
afterEach(() => void vi.unstubAllEnvs())

describe("structured data description", () => {
    /** Test that only profiles are listed, so the email address is not repeated to search engines */
    it("test_structured_data_description_with_email_contact_and_expect_profiles_only", async () => {
        const {profileData} = await load("https://example.test")

        // Describe the home page
        const data = profileData(CONTACTS)

        expect(data.mainEntity.sameAs).toEqual(["https://github.com/me"])
        expect(data.url).toBe("https://example.test/")
    })

    /** Test that the contact page is described as one */
    it("test_structured_data_description_with_contacts_and_expect_contact_page", async () => {
        const {contactData} = await load("https://example.test")

        const data = contactData(CONTACTS)

        expect(data["@type"]).toBe("ContactPage")
        expect(data.url).toBe("https://example.test/contact")
    })

    /** Test that a project page is described with its own address */
    it("test_structured_data_description_with_single_project_and_expect_own_address", async () => {
        const {projectData} = await load("https://example.test")

        const data = projectData(PROJECT)

        expect(data.url).toBe("https://example.test/projects/example")
        expect(data.name).toBe("Example")
    })

    /** Test that projects are listed as source code, numbered from 1 */
    it("test_structured_data_description_with_project_and_expect_source_code_entry", async () => {
        const {projectListData} = await load("")

        // Describe a list of one project
        const items = projectListData([PROJECT]).mainEntity.itemListElement

        expect(items).toHaveLength(1)
        expect(items[0]?.position).toBe(1)
        expect(items[0]?.item).toMatchObject({
            "@type": "SoftwareSourceCode",
            name: "Example",
            codeRepository: "https://github.com/me/example",
            keywords: "Rust, Command line",
        })
    })
})
