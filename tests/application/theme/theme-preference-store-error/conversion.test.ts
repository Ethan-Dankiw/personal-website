import {describe, expect, it} from "vitest"
import {ThemePreferenceStoreError} from "@/application/theme/theme-preference-store-error"


describe("theme preference store error conversion", () => {
    /** Test that a parsing error becomes a stored preference error with the same text */
    it("test_theme_preference_store_error_conversion_with_unknown_theme_preference_and_expect_unknown_stored_preference_error", () => {
        // Convert the error of the domain
        const error = ThemePreferenceStoreError.from({kind: "UnknownThemePreference", text: "sepia"})

        // The rejected text is kept
        expect(error).toEqual({kind: "UnknownStoredPreference", text: "sepia"})
    })
})
