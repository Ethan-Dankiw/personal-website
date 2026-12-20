import type {Project} from "@/domain/projects/project";
import type {ProjectTag} from "@/domain/projects/project-tag";

/** Represents the tags a visitor has narrowed the projects to, where none shows every project */
export type ProjectFilter = readonly ProjectTag[]

/** Define the implementation for the project filter */
export const ProjectFilter = {
    /** Create a filter from the named tags, leaving out names that no available tag has */
    from(names: readonly string[], available: readonly ProjectTag[]): ProjectFilter {
        return available.filter(tag => names.includes(tag.name))
    },

    /** Find whether the project passes the filter, which needs it to have every chosen tag */
    matches(filter: ProjectFilter, project: Project): boolean {
        const names = new Set(project.tags.map(tag => tag.name))

        return filter.every(chosen => names.has(chosen.name))
    },

    /** Find whether choosing the tag as well would still show a project */
    offers(filter: ProjectFilter, tag: ProjectTag, projects: readonly Project[]): boolean {
        return projects.some(project => ProjectFilter.matches([...filter, tag], project))
    },
} as const
