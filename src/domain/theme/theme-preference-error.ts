/** Represents the reason a theme preference could not be created */
export type ThemePreferenceError = {
    /** Marks the text as naming no known preference */
    readonly kind: "UnknownThemePreference";
    /** The text that was rejected */
    readonly text: string;
};

/** Define the implementation for the theme preference error */
export const ThemePreferenceError = {
    /** Format the error into text */
    format(error: ThemePreferenceError): string {
        return `unknown theme preference: "${error.text}"`;
    },
} as const;
