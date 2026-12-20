import {describe, expect, it} from "vitest"
import {ThemePreference} from "@/domain/theme/theme-preference"


describe("theme preference display", () => {
    /** Test that the system preference is formatted as system */
    it("test_theme_preference_display_with_system_preference_and_expect_success", () => {
        // Format the value
        const text = ThemePreference.format("system")

        // Compare with the literal text
        expect(text).toBe("system")
    })

    /** Test that the light preference is formatted as light */
    it("test_theme_preference_display_with_light_preference_and_expect_success", () => {
        // Format the value
        const text = ThemePreference.format("light")

        // Compare with the literal text
        expect(text).toBe("light")
    })

    /** Test that the dark preference is formatted as dark */
    it("test_theme_preference_display_with_dark_preference_and_expect_success", () => {
        // Format the value
        const text = ThemePreference.format("dark")

        // Compare with the literal text
        expect(text).toBe("dark")
    })
})
