import {read} from "node:fs";

export type Project = {
    readonly name: string;
    readonly description: string;
    readonly image?: string;
    readonly tags: readonly string[];
    readonly link: string;
}