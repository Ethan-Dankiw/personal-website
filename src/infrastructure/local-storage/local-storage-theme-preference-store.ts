import {ThemePreference} from "@/domain/theme/theme-preference";
import type {Result} from "@/domain/result/result";
import type {ThemePreferenceStore} from "@/application/theme/theme-preference-store";
import {ThemePreferenceStoreError} from "@/application/theme/theme-preference-store-error";

/** Represents the key the theme preference is stored under */
export const THEME_PREFERENCE_KEY = "theme-preference";

/** Define the implementation for keeping the theme preference in local storage */
export class LocalStorageThemePreferenceStore implements ThemePreferenceStore {
    /** Find the storage, which the browser may refuse to hand over */
    private readonly getStorage: () => Storage;

    /** Create the store over the storage that is found */
    constructor(getStorage: () => Storage) {
        this.getStorage = getStorage;
    }

    /** Attempt to read the saved preference, which is undefined when none has been saved */
    read(): Result<ThemePreference | undefined, ThemePreferenceStoreError> {
        let text: string | null;

        try {
            // Read the text saved by an earlier visit
            text = this.getStorage().getItem(THEME_PREFERENCE_KEY);
        } catch (error: unknown) {
            // Report why the browser refused
            return {ok: false, error: {kind: "UnreadableStorage", reason: String(error)}};
        }

        // When nothing has been saved
        if (text === null) {
            return {ok: true, value: undefined};
        }

        // Check that the text names a preference
        const parsed = ThemePreference.parse(text);

        // When the text names no preference
        if (!parsed.ok) {
            return {ok: false, error: ThemePreferenceStoreError.from(parsed.error)};
        }

        // Return the saved preference
        return {ok: true, value: parsed.value};
    }

    /** Attempt to save the preference, replacing any saved before it */
    save(preference: ThemePreference): Result<void, ThemePreferenceStoreError> {
        try {
            // Keep the preference for the next visit
            this.getStorage().setItem(THEME_PREFERENCE_KEY, ThemePreference.format(preference));
        } catch (error: unknown) {
            // Report why the browser refused
            return {ok: false, error: {kind: "UnwritableStorage", preference, reason: String(error)}};
        }

        // The preference was saved
        return {ok: true, value: undefined};
    }
}
