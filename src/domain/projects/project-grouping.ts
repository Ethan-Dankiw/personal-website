import {ProjectTagCategory} from "@/domain/projects/project-tag-category";

/** Represents what the projects are sorted into sections by: their status, or the tags of one category */
export type ProjectGrouping = "status" | ProjectTagCategory

/** Represents every grouping, in the order they are offered */
const GROUPINGS: readonly ProjectGrouping[] = ["status", ...ProjectTagCategory.ALL]

/** Define the implementation for the project grouping */
export const ProjectGrouping = {
    /** Every grouping, in the order they are offered */
    ALL: GROUPINGS,

    /** Create a grouping from its name, falling back to the status for anything else */
    from(name: string | undefined): ProjectGrouping {
        return GROUPINGS.find(grouping => grouping === name) ?? "status"
    },

    /** Format the grouping into text */
    format(grouping: ProjectGrouping): string {
        switch (grouping) {
            case "status":
                return "Completion status";

            // The rest are tag categories, which name themselves
            default:
                return ProjectTagCategory.format(grouping);
        }
    },
} as const
