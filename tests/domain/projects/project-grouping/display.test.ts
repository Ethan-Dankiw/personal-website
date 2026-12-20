import {describe, expect, it} from "vitest"
import {ProjectGrouping} from "@/domain/projects/project-grouping"


describe("project grouping display", () => {
    /** Test that each grouping is formatted as its literal text, in the order offered */
    it("test_project_grouping_display_with_every_grouping_and_expect_success", () => {
        // Format every value
        const text = ProjectGrouping.ALL.map(grouping => ProjectGrouping.format(grouping))

        // Compare with the literal text
        expect(text).toEqual(["Completion status", "Language", "Technology", "Platform", "Context"])
    })
})
