import {describe, expect, it} from "vitest"
import {ThemePreference} from "@/domain/theme/theme-preference"


describe("theme preference conversion", () => {
    /** Test that the text "system" names the system preference */
    it("test_theme_preference_parsing_with_system_text_and_expect_success", () => {
        // Parse the exact spelling
        const parsed = ThemePreference.parse("system")

        // The preference is returned
        expect(parsed).toEqual({ok: true, value: "system"})
    })

    /** Test that the text "light" names the light preference */
    it("test_theme_preference_parsing_with_light_text_and_expect_success", () => {
        // Parse the exact spelling
        const parsed = ThemePreference.parse("light")

        // The preference is returned
        expect(parsed).toEqual({ok: true, value: "light"})
    })

    /** Test that the text "dark" names the dark preference */
    it("test_theme_preference_parsing_with_dark_text_and_expect_success", () => {
        // Parse the exact spelling
        const parsed = ThemePreference.parse("dark")

        // The preference is returned
        expect(parsed).toEqual({ok: true, value: "dark"})
    })

    /** Test that empty text is rejected, carrying the text */
    it("test_theme_preference_parsing_with_empty_text_and_expect_unknown_theme_preference_error", () => {
        // Parse text that names no preference
        const parsed = ThemePreference.parse("")

        // The error carries the text exactly as given
        expect(parsed).toEqual({ok: false, error: {kind: "UnknownThemePreference", text: ""}})
    })

    /** Test that a differently cased name is rejected, carrying the text */
    it("test_theme_preference_parsing_with_uppercase_text_and_expect_unknown_theme_preference_error", () => {
        // Parse text that names no preference
        const parsed = ThemePreference.parse("Dark")

        // The error carries the text exactly as given
        expect(parsed).toEqual({ok: false, error: {kind: "UnknownThemePreference", text: "Dark"}})
    })

    /** Test that a name with surrounding spaces is rejected, carrying the text */
    it("test_theme_preference_parsing_with_padded_text_and_expect_unknown_theme_preference_error", () => {
        // Parse text that names no preference
        const parsed = ThemePreference.parse(" dark ")

        // The error carries the text exactly as given
        expect(parsed).toEqual({ok: false, error: {kind: "UnknownThemePreference", text: " dark "}})
    })

    /** Test that an unknown name is rejected, carrying the text */
    it("test_theme_preference_parsing_with_unknown_text_and_expect_unknown_theme_preference_error", () => {
        // Parse text that names no preference
        const parsed = ThemePreference.parse("sepia")

        // The error carries the text exactly as given
        expect(parsed).toEqual({ok: false, error: {kind: "UnknownThemePreference", text: "sepia"}})
    })
})
