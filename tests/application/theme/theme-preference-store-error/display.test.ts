import {describe, expect, it} from "vitest"
import {ThemePreferenceStoreError} from "@/application/theme/theme-preference-store-error"


describe("theme preference store error display", () => {
    /** Test that the unreadable storage is formatted as theme preference storage could not be read: access denied */
    it("test_theme_preference_store_error_display_with_unreadable_storage_and_expect_success", () => {
        // Format the value
        const text = ThemePreferenceStoreError.format({kind: "UnreadableStorage", reason: "access denied"})

        // Compare with the literal text
        expect(text).toBe("theme preference storage could not be read: access denied")
    })

    /** Test that the unwritable storage is formatted as theme preference 'dark' could not be saved: quota exceeded */
    it("test_theme_preference_store_error_display_with_unwritable_storage_and_expect_success", () => {
        // Format the value
        const text = ThemePreferenceStoreError.format({kind: "UnwritableStorage", preference: "dark", reason: "quota exceeded"})

        // Compare with the literal text
        expect(text).toBe("theme preference \"dark\" could not be saved: quota exceeded")
    })

    /** Test that the unknown stored preference is formatted as unknown stored theme preference: 'sepia' */
    it("test_theme_preference_store_error_display_with_unknown_stored_preference_and_expect_success", () => {
        // Format the value
        const text = ThemePreferenceStoreError.format({kind: "UnknownStoredPreference", text: "sepia"})

        // Compare with the literal text
        expect(text).toBe("unknown stored theme preference: \"sepia\"")
    })
})
