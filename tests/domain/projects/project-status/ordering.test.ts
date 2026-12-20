import {describe, expect, it} from "vitest"
import {ProjectStatus} from "@/domain/projects/project-status"


describe("project status ordering", () => {
    /** Test that completed projects are listed before those in progress */
    it("test_project_status_ordering_with_every_status_and_expect_completed_first", () => {
        // Read the order the sections are shown in
        const statuses = ProjectStatus.ALL

        // Every status appears once, completed first
        expect(statuses).toEqual(["completed", "in-progress"])
    })
})
