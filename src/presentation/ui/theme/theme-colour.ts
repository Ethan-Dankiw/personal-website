import type {Theme} from "@/domain/theme/theme";

/**
 * Represents the colour browsers paint their own bars with, such as around the notch
 *
 * Each repeats `--background` from the style sheet, written in hex for the browser
 */
export const THEME_COLOURS: Readonly<Record<Theme, string>> = {
    light: "#f8f4fe",
    dark: "#11101c",
};
