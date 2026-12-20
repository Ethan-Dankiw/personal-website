/** Represents what a tag says about a project */
export type ProjectTagCategory = "language" | "technology" | "platform" | "context"

/** Define the implementation for the project tag category */
export const ProjectTagCategory = {
    /** Every category, in the order their tags are shown */
    ALL: ["language", "technology", "platform", "context"],

    /** Format the category into text */
    format(category: ProjectTagCategory): string {
        switch (category) {
            case "language":
                return "Language";

            case "technology":
                return "Technology";

            case "platform":
                return "Platform";

            case "context":
                return "Context";

            // Fail the type check when a category is not handled
            default:
                return category satisfies never;
        }
    },
} as const
