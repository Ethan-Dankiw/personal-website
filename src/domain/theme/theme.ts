/** Represents the colours currently shown on screen */
export type Theme = "light" | "dark"

/** Define the implementation for the theme */
export const Theme = {
    /** Format the theme into text */
    format(theme: Theme): string {
        return theme;
    }
} as const