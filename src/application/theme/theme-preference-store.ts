import type {Result} from "@/domain/result/result";
import type {ThemePreference} from "@/domain/theme/theme-preference";
import type {ThemePreferenceStoreError} from "@/application/theme/theme-preference-store-error";

/**
 * Represents the place a theme preference is kept between visits
 *
 * Implementations are described as: `<Technology>ThemePreferenceStore`
 */
export interface ThemePreferenceStore {
    /** Attempt to read the saved preference, which is undefined when none has been saved */
    read(): Result<ThemePreference | undefined, ThemePreferenceStoreError>;

    /** Attempt to save the preference, replacing any saved before it */
    save(preference: ThemePreference): Result<void, ThemePreferenceStoreError>;
}
