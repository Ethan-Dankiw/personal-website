import {describe, expect, it} from "vitest"
import type {Project} from "@/domain/projects/project"
import {ProjectFilter} from "@/domain/projects/project-filter"
import type {ProjectTag} from "@/domain/projects/project-tag"

/** Represents tags to choose between, two of one category and one of another */
const RUST: ProjectTag = {name: "Rust", category: "language"}
const JAVA: ProjectTag = {name: "Java", category: "language"}
const LINUX: ProjectTag = {name: "Linux", category: "platform"}

/** Represents a project written in Rust that has no platform */
const PROJECT: Project = {identifier: "example", name: "Example", description: "An example", status: "completed", tags: [RUST]}

describe("project filter matching", () => {
    /** Test that an empty filter lets every project through */
    it("test_project_filter_matching_with_no_tags_and_expect_true", () => {
        expect(ProjectFilter.matches([], PROJECT)).toBe(true)
    })

    /** Test that a project lacking the only chosen tag is left out */
    it("test_project_filter_matching_with_absent_tag_and_expect_false", () => {
        expect(ProjectFilter.matches([JAVA], PROJECT)).toBe(false)
    })

    /** Test that either of two tags from one category will do */
    it("test_project_filter_matching_with_one_of_two_languages_and_expect_true", () => {
        expect(ProjectFilter.matches([JAVA, RUST], PROJECT)).toBe(true)
    })

    /** Test that a second category narrows the choice */
    it("test_project_filter_matching_with_unmatched_second_category_and_expect_false", () => {
        expect(ProjectFilter.matches([RUST, LINUX], PROJECT)).toBe(false)
    })
})
