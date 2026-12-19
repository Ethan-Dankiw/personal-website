/** Represents how far along a project is */
export type ProjectStatus = "in-progress" | "completed"

/** Define the implementation for the project status */
export const ProjectStatus = {
    /** Every status, in the order they are shown */
    ALL: ["completed", "in-progress"],

    /** Format the status into text */
    format(status: ProjectStatus): string {
        switch (status) {
            case "in-progress":
                return "In Progress";

            case "completed":
                return "Completed";

            // Fail the type check when a status is not handled
            default:
                return status satisfies never;
        }
    },
} as const
