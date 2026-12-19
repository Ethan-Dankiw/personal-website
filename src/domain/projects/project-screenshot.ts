/** Represents a picture of a project */
export type ProjectScreenshot = {
    /** Where the picture is served from */
    readonly source: string;
    /** A short name for what is shown */
    readonly title: string;
    /** An explanation of what is shown */
    readonly description: string;
}
