import type {ProjectStatus} from "@/domain/projects/project-status";

export type Project = {
    readonly identifier: string;
    readonly name: string;
    readonly description: string;
    readonly status: ProjectStatus;
    readonly image?: string | readonly string[];
    readonly tags: readonly string[];
    readonly link?: string;
}