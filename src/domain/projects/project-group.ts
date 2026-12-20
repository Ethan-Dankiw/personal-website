import type {Project} from "@/domain/projects/project";
import type {ProjectGrouping} from "@/domain/projects/project-grouping";
import {ProjectStatus} from "@/domain/projects/project-status";
import {ProjectTag} from "@/domain/projects/project-tag";
import {ProjectTagCategory} from "@/domain/projects/project-tag-category";

/** Represents one section of the projects */
export type ProjectGroup = {
    /** Tells the section apart from the others */
    readonly key: string;
    /** The heading of the section */
    readonly name: string;
    readonly projects: readonly Project[];
}

/** Define the implementation for the project group */
export const ProjectGroup = {
    /** The key of the section for projects with no tag to group them by */
    UNTAGGED: "untagged",

    /**
     * Sort the projects into sections, leaving out sections with no project.
     * A project with several tags of the category appears in the section of each
     */
    from(grouping: ProjectGrouping, projects: readonly Project[], tags: readonly ProjectTag[]): readonly ProjectGroup[] {
        if (grouping === "status") {
            return ProjectStatus.ALL
                .map(status => ({
                    key: status,
                    name: ProjectStatus.format(status),
                    projects: projects.filter(project => project.status === status),
                }))
                .filter(group => group.projects.length > 0)
        }

        // The tags of the chosen category, in the order given
        const chosen = tags.filter(tag => tag.category === grouping)

        const groups = chosen.map(tag => ({
            key: tag.name,
            name: ProjectTag.format(tag),
            projects: projects.filter(project => project.tags.some(used => used.name === tag.name)),
        }))

        // Projects with none of those tags come last, so that grouping never hides one
        const untagged = {
            key: ProjectGroup.UNTAGGED,
            name: `No ${ProjectTagCategory.format(grouping).toLowerCase()}`,
            projects: projects.filter(project => !project.tags.some(used => chosen.some(tag => tag.name === used.name))),
        }

        return [...groups, untagged].filter(group => group.projects.length > 0)
    },
} as const
