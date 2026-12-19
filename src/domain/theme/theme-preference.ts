import type {Result} from "@/domain/result/result";
import type {Theme} from "@/domain/theme/theme";
import type {ThemePreferenceError} from "@/domain/theme/theme-preference-error";

/** Represents every theme preference, in the order a visitor cycles through them */
const THEME_PREFERENCES = ["system", "light", "dark"] as const;

/** Represents the theme a visitor has chosen */
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

/** Define the implementation for the theme preference */
export const ThemePreference = {
    /** Attempt to create a theme preference from the text */
    parse(text: string): Result<ThemePreference, ThemePreferenceError> {
        // Find the preference spelled exactly like the text
        const preference = THEME_PREFERENCES.find((candidate) => candidate === text);

        // When no preference is spelled like the text
        if (preference === undefined) {
            return {ok: false, error: {kind: "UnknownThemePreference", text}};
        }

        // Return the preference that was found
        return {ok: true, value: preference};
    },

    /** Find the theme to show for the preference on a device using the system theme */
    resolve(preference: ThemePreference, system: Theme): Theme {
        switch (preference) {
            // Follow the device
            case "system":
                return system;

            // Override the device with the choice of the visitor
            case "light":
            case "dark":
                return preference;

            // Fail the type check when a preference is not handled
            default:
                return preference satisfies never;
        }
    },

    /** Format the theme preference into text */
    format(preference: ThemePreference): string {
        return preference;
    },
} as const;
