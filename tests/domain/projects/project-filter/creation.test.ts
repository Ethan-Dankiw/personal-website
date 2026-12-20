import {describe, expect, it} from "vitest"
import {ProjectFilter} from "@/domain/projects/project-filter"
import type {ProjectTag} from "@/domain/projects/project-tag"

/** Represents the only tag there is to choose */
const RUST: ProjectTag = {name: "Rust", category: "language"}

describe("project filter creation", () => {
    /** Test that a name from an edited address, which no tag has, is left out */
    it("test_project_filter_creation_with_unknown_name_and_expect_left_out", () => {
        // Name one tag that exists and one that does not
        const filter = ProjectFilter.from(["Rust", "Cobol"], [RUST])

        expect(filter).toEqual([RUST])
    })
})
