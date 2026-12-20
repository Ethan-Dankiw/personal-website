import type {ProjectScreenshot} from "@/domain/projects/project-screenshot";
import type {ProjectWriteUp} from "@/domain/projects/project-write-up";
import type {ProjectTag} from "@/domain/projects/project-tag";
import type {ProjectStatus} from "@/domain/projects/project-status";

export type Project = {
    readonly identifier: string;
    readonly name: string;
    readonly description: string;
    readonly status: ProjectStatus;
    readonly image?: ProjectScreenshot | readonly ProjectScreenshot[];
    readonly tags: readonly ProjectTag[];
    readonly link?: string;
    readonly writeUp?: ProjectWriteUp;
}