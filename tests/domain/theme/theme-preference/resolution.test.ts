import {describe, expect, it} from "vitest"
import {ThemePreference} from "@/domain/theme/theme-preference"


describe("theme preference resolution", () => {
    /** Test that the system preference on a light device shows the light theme */
    it("test_theme_preference_resolution_with_system_preference_on_light_device_and_expect_light", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("system", "light")

        // The light theme is shown
        expect(theme).toBe("light")
    })

    /** Test that the system preference on a dark device shows the dark theme */
    it("test_theme_preference_resolution_with_system_preference_on_dark_device_and_expect_dark", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("system", "dark")

        // The dark theme is shown
        expect(theme).toBe("dark")
    })

    /** Test that the light preference on a light device shows the light theme */
    it("test_theme_preference_resolution_with_light_preference_on_light_device_and_expect_light", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("light", "light")

        // The light theme is shown
        expect(theme).toBe("light")
    })

    /** Test that the light preference on a dark device shows the light theme */
    it("test_theme_preference_resolution_with_light_preference_on_dark_device_and_expect_light", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("light", "dark")

        // The light theme is shown
        expect(theme).toBe("light")
    })

    /** Test that the dark preference on a light device shows the dark theme */
    it("test_theme_preference_resolution_with_dark_preference_on_light_device_and_expect_dark", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("dark", "light")

        // The dark theme is shown
        expect(theme).toBe("dark")
    })

    /** Test that the dark preference on a dark device shows the dark theme */
    it("test_theme_preference_resolution_with_dark_preference_on_dark_device_and_expect_dark", () => {
        // Resolve against the theme of the device
        const theme = ThemePreference.resolve("dark", "dark")

        // The dark theme is shown
        expect(theme).toBe("dark")
    })
})
