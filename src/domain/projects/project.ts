export type Project = {
    readonly identifier: string;
    readonly name: string;
    readonly description: string;
    readonly image?: string | readonly string[];
    readonly tags: readonly string[];
    readonly link?: string;
}