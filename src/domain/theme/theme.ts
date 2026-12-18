export type Theme = "light" | "dark"

export const Theme = {
    format(theme: Theme): string {
        return theme;
    }
} as const