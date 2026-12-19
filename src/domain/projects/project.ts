export type Project = {
    readonly name: string;
    readonly description: string;
    readonly image?: string | readonly string[];
    readonly tags: readonly string[];
    readonly link: string;
}