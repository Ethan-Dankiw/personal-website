import {ReactNode, useId, useState} from "react";
import {Check, ListFilter} from "lucide-react";
import type {ProjectFilter} from "@/domain/projects/project-filter";
import type {ProjectTag} from "@/domain/projects/project-tag";
import {ProjectTagCategory} from "@/domain/projects/project-tag-category";
import {Button} from "@/presentation/shadcn/components/ui/button";
import {cn} from "@/presentation/shadcn/lib/utils";

type Props = {
    /** Every tag that can be chosen */
    available: readonly ProjectTag[]
    /** The tags worth choosing next, along with those chosen */
    offered: readonly ProjectTag[]
    /** The tags chosen now */
    selected: ProjectFilter
    /** How many projects pass the filter, out of how many */
    shown: number
    total: number
    onChange: (names: readonly string[]) => void
}

/** Draw the card used to choose tags */
export default function ProjectFilterBar(props: Readonly<Props>): ReactNode {
    const names = props.selected.map(tag => tag.name)
    const [open, setOpen] = useState(false)
    const panel = useId()

    // Choose the tag, or drop it when already chosen
    const toggle = (name: string) => props.onChange(
        names.includes(name) ? names.filter(other => other !== name) : [...names, name]
    )

    return (
        <section aria-label={"Filter projects"} className={"min-w-0 overflow-hidden rounded-xl border-2 border-muted bg-card shadow-md"}>
            <div className={"flex min-h-12 items-center justify-between gap-2 border-b-2 border-muted bg-muted/50 px-4 py-2"}>
                <h2 className={"flex items-center gap-2 text-sm font-medium whitespace-nowrap"}>
                    <ListFilter aria-hidden={true} className={"size-4"}/>
                    <span>Filter<span className={"sr-only md:not-sr-only"}> by tag</span></span>
                </h2>

                {/* Keeps its space while hidden, so the card does not change height */}
                    <Button variant={"ghost"} className={cn(names.length === 0 && "invisible")} onClick={() => props.onChange([])}>
                        Clear<span className={"sr-only md:not-sr-only"}> filters</span>
                    </Button>

                {/* A narrow screen folds the tags away, so the projects stay near the top */}
                <Button
                    variant={"outline"}
                    className={"ml-auto md:hidden"}
                    aria-expanded={open}
                    aria-controls={panel}
                    onClick={() => setOpen(!open)}
                >
                    {open ? "Hide" : "Show"}<span className={"sr-only"}> tags</span>
                </Button>
            </div>

            <div id={panel} className={cn("gap-3 p-4 md:grid", open ? "grid" : "hidden")}>
                    {ProjectTagCategory.ALL.map(category => {
                    // Leave out a category that nothing uses
                    if (!props.available.some(tag => tag.category === category)) return null

                    const tags = props.offered.filter(tag => tag.category === category)

                    return (
                        <fieldset key={category}>
                            <legend className={"mb-2 text-sm text-muted-foreground"}>{ProjectTagCategory.format(category)}</legend>
                            {/* As tall as one row of tags even when empty, so the card holds still */}
                            <div className={"flex min-h-8 flex-wrap items-center gap-2 pointer-coarse:min-h-11"}>
                                {tags.length === 0 && <span className={"text-sm text-muted-foreground"}>None with these tags</span>}
                                {tags.map(tag => {
                                    const chosen = names.includes(tag.name)

                                    return (
                                        <Button
                                            key={tag.name}
                                            variant={chosen ? "default" : "outline"}
                                            aria-pressed={chosen}
                                            // The tick sits in the padding, so choosing a tag does not widen it
                                            className={"relative border-2 px-5"}
                                            onClick={() => toggle(tag.name)}
                                        >
                                            {chosen && <Check aria-hidden={true} className={"absolute left-1 size-3.5"}/>}
                                            {tag.name}
                                        </Button>
                                    )
                                })}
                            </div>
                        </fieldset>
                    )
                })}
            </div>

            {/* Always present, so that changes are announced */}
            <p role={"status"} className={"border-t-2 border-muted px-4 py-2 text-sm text-muted-foreground"}>
                {names.length > 0 ? `Showing ${props.shown} of ${props.total} projects` : `Showing all ${props.total} projects`}
            </p>
        </section>
    )
}
