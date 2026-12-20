import {describe, expect, it} from "vitest"
import {ProjectStatus} from "@/domain/projects/project-status"


describe("project status display", () => {
    /** Test that the in progress status is formatted as In Progress */
    it("test_project_status_display_with_in_progress_status_and_expect_success", () => {
        // Format the value
        const text = ProjectStatus.format("in-progress")

        // Compare with the literal text
        expect(text).toBe("In Progress")
    })

    /** Test that the completed status is formatted as Completed */
    it("test_project_status_display_with_completed_status_and_expect_success", () => {
        // Format the value
        const text = ProjectStatus.format("completed")

        // Compare with the literal text
        expect(text).toBe("Completed")
    })
})
