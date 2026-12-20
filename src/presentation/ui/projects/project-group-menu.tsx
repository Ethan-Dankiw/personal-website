import {ReactNode} from "react";
import {ChevronDown, Layers} from "lucide-react";
import {ProjectGrouping} from "@/domain/projects/project-grouping";
import {Button} from "@/presentation/shadcn/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/presentation/shadcn/components/ui/dropdown-menu";

type Props = {
    /** What the projects are grouped by now */
    selected: ProjectGrouping
    onChange: (grouping: ProjectGrouping) => void
}

/** Draw the menu used to choose what the projects are grouped by */
export default function ProjectGroupMenu(props: Readonly<Props>): ReactNode {
    return (
        <DropdownMenu>
            {/* Names the current choice, so it can be read without opening the menu */}
            <DropdownMenuTrigger render={<Button variant={"outline"} className={"border-2"}/>}>
                <Layers aria-hidden={true}/>
                <span>Group by: {ProjectGrouping.format(props.selected)}</span>
                <ChevronDown aria-hidden={true}/>
            </DropdownMenuTrigger>

            <DropdownMenuContent align={"end"} className={"min-w-52"}>
                <DropdownMenuRadioGroup value={props.selected} onValueChange={(name: string) => props.onChange(ProjectGrouping.from(name))}>
                    {ProjectGrouping.ALL.map(grouping => (
                        <DropdownMenuRadioItem key={grouping} value={grouping} closeOnClick={true}>
                            {ProjectGrouping.format(grouping)}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
