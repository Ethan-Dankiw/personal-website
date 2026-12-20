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

    /**
     * Find whether the project passes the filter
     *
     * Tags of one category widen the choice, so any of them will do. Each further category
     * narrows it, so the project needs a match in every category chosen
     */
    matches(filter: ProjectFilter, project: Project): boolean {
        const names = new Set(project.tags.map(tag => tag.name))

        return filter.every(chosen => filter.some(tag => tag.category === chosen.category && names.has(tag.name)))
    },
} as const
