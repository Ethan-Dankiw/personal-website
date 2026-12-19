import type {ThemePreference} from "@/domain/theme/theme-preference";
import type {ThemePreferenceError} from "@/domain/theme/theme-preference-error";

/** Represents the reason a theme preference could not be read or saved */
export type ThemePreferenceStoreError =
    | {
    /** Marks the storage as refusing to be read */
    readonly kind: "UnreadableStorage";
    /** What the storage reported */
    readonly reason: string;
}
    | {
    /** Marks the storage as refusing to be written */
    readonly kind: "UnwritableStorage";
    /** The preference that was not saved */
    readonly preference: ThemePreference;
    /** What the storage reported */
    readonly reason: string;
}
    | {
    /** Marks the stored text as naming no known preference */
    readonly kind: "UnknownStoredPreference";
    /** The text that was stored */
    readonly text: string;
};

/** Define the implementation for the theme preference store error */
export const ThemePreferenceStoreError = {
    /** Create a theme preference store error from a theme preference error */
    from(error: ThemePreferenceError): ThemePreferenceStoreError {
        return {kind: "UnknownStoredPreference", text: error.text};
    },

    /** Format the error into text */
    format(error: ThemePreferenceStoreError): string {
        switch (error.kind) {
            // The storage could not be read
            case "UnreadableStorage":
                return `theme preference storage could not be read: ${error.reason}`;

            // The preference could not be saved
            case "UnwritableStorage":
                return `theme preference "${error.preference}" could not be saved: ${error.reason}`;

            // The stored text is not a preference
            case "UnknownStoredPreference":
                return `unknown stored theme preference: "${error.text}"`;

            // Fail the type check when a variant is not handled
            default:
                return error satisfies never;
        }
    },
} as const;
