/** Represents the longer account of a project, each part as a list of paragraphs */
export type ProjectWriteUp = {
    /** What the project is for */
    readonly problem?: readonly string[];
    /** How it is put together, along with the reasons */
    readonly design?: readonly string[];
    /** What building it taught me */
    readonly lessons?: readonly string[];
}
