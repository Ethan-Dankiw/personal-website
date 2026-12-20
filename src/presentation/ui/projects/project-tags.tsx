import {ReactNode} from "react";
import {ProjectTag} from "@/domain/projects/project-tag";
import {ProjectTagCategory} from "@/domain/projects/project-tag-category";
import {Badge} from "@/presentation/shadcn/components/ui/badge";

/** Represents how each category is drawn: what it is built with is filled, the rest outlined */
const VARIANTS: Readonly<Record<ProjectTagCategory, "secondary" | "outline">> = {
    language: "secondary",
    technology: "secondary",
    platform: "secondary",
    context: "outline",
}

/** Draw the tags of a project, grouped by category, as part of a row of badges */
export default function ProjectTags(props: Readonly<{ tags: readonly ProjectTag[] }>): ReactNode {
    return props.tags.toSorted(ProjectTag.compare).map(tag => (
        <Badge key={tag.name} variant={VARIANTS[tag.category]} title={ProjectTagCategory.format(tag.category)}>
            {ProjectTag.format(tag)}
        </Badge>
    ))
}
