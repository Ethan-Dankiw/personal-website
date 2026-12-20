import {describe, expect, it} from "vitest"
import {ProjectTagCategory} from "@/domain/projects/project-tag-category"

describe("project tag category display", () => {
    /** Test that the language category is formatted as Language */
    it("test_project_tag_category_display_with_language_category_and_expect_success", () => {
        // Format the value
        const text = ProjectTagCategory.format("language")

        // Compare with the literal text
        expect(text).toBe("Language")
    })

    /** Test that the technology category is formatted as Technology */
    it("test_project_tag_category_display_with_technology_category_and_expect_success", () => {
        // Format the value
        const text = ProjectTagCategory.format("technology")

        // Compare with the literal text
        expect(text).toBe("Technology")
    })

    /** Test that the platform category is formatted as Platform */
    it("test_project_tag_category_display_with_platform_category_and_expect_success", () => {
        // Format the value
        const text = ProjectTagCategory.format("platform")

        // Compare with the literal text
        expect(text).toBe("Platform")
    })

    /** Test that the context category is formatted as Context */
    it("test_project_tag_category_display_with_context_category_and_expect_success", () => {
        // Format the value
        const text = ProjectTagCategory.format("context")

        // Compare with the literal text
        expect(text).toBe("Context")
    })
})
