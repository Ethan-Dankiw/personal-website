import React from "react"
import {MonitorIcon, MoonIcon, SunIcon} from "lucide-react";
import {ThemePreference} from "@/domain/theme/theme-preference";
import {Button} from "@/presentation/shadcn/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/presentation/shadcn/components/ui/dropdown-menu";
import {useThemeContext} from "@/presentation/ui/theme/theme-context";

/**
 * Draw the menu used to choose the theme
 */
export function ThemeMenu(): React.ReactNode {
    const {preference, setPreference} = useThemeContext();

    // Accept only a value that names a preference
    const choose = (value: string) => {
        const parsed = ThemePreference.parse(value);

        if (parsed.ok) {
            setPreference(parsed.value);
        }
    };

    return (
        <DropdownMenu>
            {/* The page attribute picks the icon, so the right one shows before the application has loaded */}
            <DropdownMenuTrigger render={<Button variant={"outline"} size={"icon"} aria-label={"Choose theme"}/>}>
                <SunIcon className={"absolute h-[1.2rem] w-[1.2rem] scale-0 -rotate-90 transition-all in-data-[theme-preference=light]:scale-100 in-data-[theme-preference=light]:rotate-0"}/>
                <MoonIcon className={"absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all in-data-[theme-preference=dark]:scale-100 in-data-[theme-preference=dark]:rotate-0"}/>
                <MonitorIcon className={"absolute h-[1.2rem] w-[1.2rem] scale-100 transition-all in-data-[theme-preference=dark]:scale-0 in-data-[theme-preference=light]:scale-0"}/>
                <span className="sr-only">Toggle theme</span>
            </DropdownMenuTrigger>

            <DropdownMenuContent align={"end"}>
                <DropdownMenuRadioGroup value={preference} onValueChange={choose}>
                    <DropdownMenuRadioItem value={"light"} closeOnClick={true}><SunIcon/>Light</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value={"dark"} closeOnClick={true}><MoonIcon/>Dark</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value={"system"} closeOnClick={true}><MonitorIcon/>System</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
