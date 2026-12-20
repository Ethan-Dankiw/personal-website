import {describe, expect, it} from "vitest"
import {ProjectGrouping} from "@/domain/projects/project-grouping"


describe("project grouping creation", () => {
    /** Test that the name of a grouping creates that grouping */
    it("test_project_grouping_creation_with_platform_name_and_expect_platform", () => {
        expect(ProjectGrouping.from("platform")).toBe("platform")
    })

    /** Test that no name groups by status */
    it("test_project_grouping_creation_with_no_name_and_expect_status", () => {
        expect(ProjectGrouping.from(undefined)).toBe("status")
    })

    /** Test that a name no grouping has groups by status */
    it("test_project_grouping_creation_with_unknown_name_and_expect_status", () => {
        expect(ProjectGrouping.from("colour")).toBe("status")
    })
})
