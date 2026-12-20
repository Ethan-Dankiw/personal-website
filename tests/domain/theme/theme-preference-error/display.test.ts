import {describe, expect, it} from "vitest"
import {ThemePreferenceError} from "@/domain/theme/theme-preference-error"


describe("theme preference error display", () => {
    /** Test that the unknown theme preference is formatted as unknown theme preference: 'sepia' */
    it("test_theme_preference_error_display_with_unknown_theme_preference_and_expect_success", () => {
        // Format the value
        const text = ThemePreferenceError.format({kind: "UnknownThemePreference", text: "sepia"})

        // Compare with the literal text
        expect(text).toBe("unknown theme preference: \"sepia\"")
    })
})
