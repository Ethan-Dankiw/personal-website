import {describe, expect, it} from "vitest"
import type {Project} from "@/domain/projects/project"
import {ProjectGroup} from "@/domain/projects/project-group"
import type {ProjectGrouping} from "@/domain/projects/project-grouping"
import type {ProjectTag} from "@/domain/projects/project-tag"

/** Represents tags to group by */
const RUST: ProjectTag = {name: "Rust", category: "language"}
const JAVA: ProjectTag = {name: "Java", category: "language"}
const LINUX: ProjectTag = {name: "Linux", category: "platform"}
const TAGS = [LINUX, RUST, JAVA]

/** Represents projects to be grouped */
const MONITOR: Project = {identifier: "monitor", name: "Monitor", description: "An example", status: "completed", tags: [RUST, LINUX]}
const CONSENSUS: Project = {identifier: "consensus", name: "Consensus", description: "An example", status: "in-progress", tags: [JAVA]}
const BLANK: Project = {identifier: "blank", name: "Blank", description: "An example", status: "completed", tags: []}

/** Reduce the sections to their headings and the projects under each */
function outline(grouping: ProjectGrouping, projects: readonly Project[]) {
    return ProjectGroup.from(grouping, projects, TAGS)
        .map(group => [group.name, group.projects.map(project => project.name)])
}

describe("project group creation", () => {
    /** Test that grouping by status lists completed projects first */
    it("test_project_group_creation_with_status_grouping_and_expect_completed_first", () => {
        expect(outline("status", [CONSENSUS, MONITOR])).toEqual([
            ["Completed", ["Monitor"]],
            ["In Progress", ["Consensus"]],
        ])
    })

    /** Test that a category makes a section per tag, then one for projects without any */
    it("test_project_group_creation_with_platform_grouping_and_expect_untagged_last", () => {
        expect(outline("platform", [MONITOR, CONSENSUS])).toEqual([
            ["Linux", ["Monitor"]],
            ["No platform", ["Consensus"]],
        ])
    })

    /** Test that a project with two tags of the category is listed under each, in the order the tags are given */
    it("test_project_group_creation_with_two_languages_and_expect_project_in_each", () => {
        const bilingual: Project = {...BLANK, name: "Bilingual", tags: [JAVA, RUST]}

        expect(outline("language", [bilingual])).toEqual([
            ["Rust", ["Bilingual"]],
            ["Java", ["Bilingual"]],
        ])
    })

    /** Test that no projects make no sections */
    it("test_project_group_creation_with_no_projects_and_expect_empty", () => {
        expect(outline("language", [])).toEqual([])
    })
})
