import {describe, expect, it} from "vitest"
import {Theme} from "@/domain/theme/theme"


describe("theme display", () => {
    /** Test that the light theme is formatted as light */
    it("test_theme_display_with_light_theme_and_expect_success", () => {
        // Format the value
        const text = Theme.format("light")

        // Compare with the literal text
        expect(text).toBe("light")
    })

    /** Test that the dark theme is formatted as dark */
    it("test_theme_display_with_dark_theme_and_expect_success", () => {
        // Format the value
        const text = Theme.format("dark")

        // Compare with the literal text
        expect(text).toBe("dark")
    })
})
