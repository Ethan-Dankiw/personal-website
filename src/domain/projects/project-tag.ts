import {ProjectTagCategory} from "@/domain/projects/project-tag-category";

/** Represents a label on a project, which projects can be grouped by */
export type ProjectTag = {
    /** The text shown, spelled the same on every project */
    readonly name: string;
    /** What the label says about the project */
    readonly category: ProjectTagCategory;
}

/** Define the implementation for the project tag */
export const ProjectTag = {
    /** Order two tags by category, leaving tags of one category as they were */
    compare(first: ProjectTag, second: ProjectTag): number {
        const order: readonly ProjectTagCategory[] = ProjectTagCategory.ALL

        return order.indexOf(first.category) - order.indexOf(second.category)
    },

    /** Format the tag into text */
    format(tag: ProjectTag): string {
        return tag.name
    },
} as const
