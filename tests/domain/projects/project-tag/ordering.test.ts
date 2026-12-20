import {describe, expect, it} from "vitest"
import {ProjectTag} from "@/domain/projects/project-tag"

describe("project tag ordering", () => {
    /** Test that tags are grouped by category, keeping their order within one */
    it("test_project_tag_ordering_with_mixed_categories_and_expect_grouped_by_category", () => {
        // List a setting first and two languages apart
        const tags: ProjectTag[] = [
            {name: "Hackathon", category: "context"},
            {name: "TypeScript", category: "language"},
            {name: "Linux", category: "platform"},
            {name: "Rust", category: "language"},
        ]

        const names = tags.toSorted(ProjectTag.compare).map(ProjectTag.format)

        expect(names).toEqual(["TypeScript", "Rust", "Linux", "Hackathon"])
    })
})
