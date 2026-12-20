import {describe, expect, it} from "vitest"
import type {Project} from "@/domain/projects/project"
import {ProjectFilter} from "@/domain/projects/project-filter"
import type {ProjectTag} from "@/domain/projects/project-tag"

/** Represents tags to choose between, two of one category and one of another */
const RUST: ProjectTag = {name: "Rust", category: "language"}
const JAVA: ProjectTag = {name: "Java", category: "language"}
const LINUX: ProjectTag = {name: "Linux", category: "platform"}

/** Represents a Rust project on Linux and a Java project with no platform */
const PROJECTS: readonly Project[] = [
    {identifier: "first", name: "First", description: "A project", status: "completed", tags: [RUST, LINUX]},
    {identifier: "second", name: "Second", description: "A project", status: "completed", tags: [JAVA]},
]

describe("project filter offering", () => {
    /** Test that a platform no chosen language is used on is not offered */
    it("test_project_filter_offering_with_unshared_platform_and_expect_false", () => {
        expect(ProjectFilter.offers([JAVA], LINUX, PROJECTS)).toBe(false)
    })

    /** Test that a second language is offered, as it widens the choice */
    it("test_project_filter_offering_with_second_language_and_expect_true", () => {
        expect(ProjectFilter.offers([JAVA], RUST, PROJECTS)).toBe(true)
    })

    /** Test that a language is not offered when nothing on the chosen platform uses it */
    it("test_project_filter_offering_with_unused_language_on_platform_and_expect_false", () => {
        expect(ProjectFilter.offers([LINUX], JAVA, PROJECTS)).toBe(false)
    })
})
