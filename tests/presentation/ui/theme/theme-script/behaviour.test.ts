import {describe, expect, it} from "vitest"
import {ThemePreference} from "@/domain/theme/theme-preference"
import {getThemeScript} from "@/presentation/ui/theme/theme-script"

/** Run the script against a stand-in page, reporting what it did to it */
function run(stored: string | null | Error, deviceIsDark: boolean) {
    const page = {dark: false, preference: "", barColour: ""}

    // Only the parts of the browser the script touches
    const localStorage = {
        getItem: () => {
            if (stored instanceof Error) throw stored
            return stored
        },
    }
    const document = {
        createElement: () => ({name: "", content: ""}),
        head: {appendChild: (meta: {content: string}) => page.barColour = meta.content},
        documentElement: {
            classList: {toggle: (_: string, on: boolean) => page.dark = on},
            setAttribute: (_: string, value: string) => page.preference = value,
        },
    }
    const matchMedia = () => ({matches: deviceIsDark})

    new Function("localStorage", "matchMedia", "document", getThemeScript("theme-preference"))(localStorage, matchMedia, document)

    return page
}

describe("theme script behaviour", () => {
    /** Test that nothing saved on a light device shows the light theme */
    it("test_theme_script_execution_with_nothing_saved_on_light_device_and_expect_light", () => {
        // Run the script as the browser would
        const page = run(null, false)

        // Check the colours and the named preference
        expect(page).toEqual({dark: false, preference: "system", barColour: "#f8f4fe"})
    })

    /** Test that nothing saved on a dark device shows the dark theme */
    it("test_theme_script_execution_with_nothing_saved_on_dark_device_and_expect_dark", () => {
        // Run the script as the browser would
        const page = run(null, true)

        // Check the colours and the named preference
        expect(page).toEqual({dark: true, preference: "system", barColour: "#11101c"})
    })

    /** Test that unknown saved text on a dark device shows the dark theme */
    it("test_theme_script_execution_with_unknown_text_on_dark_device_and_expect_dark", () => {
        // Run the script as the browser would
        const page = run("sepia", true)

        // Check the colours and the named preference
        expect(page).toEqual({dark: true, preference: "system", barColour: "#11101c"})
    })

    /** Test that refused storage on a dark device shows the dark theme */
    it("test_theme_script_execution_with_refused_storage_on_dark_device_and_expect_dark", () => {
        // Run the script as the browser would
        const page = run(new Error("access denied"), true)

        // Check the colours and the named preference
        expect(page).toEqual({dark: true, preference: "system", barColour: "#11101c"})
    })


    /** Test that the script, which repeats the rule, agrees with the domain */
    it("test_theme_script_execution_with_any_preference_and_expect_same_theme_as_resolution", () => {
        // Every preference on every device
        for (const preference of ["system", "light", "dark"] as const) {
            for (const system of ["light", "dark"] as const) {
                const page = run(preference, system === "dark")

                // The domain decides what is right
                expect(page.dark).toBe(ThemePreference.resolve(preference, system) === "dark")
            }
        }
    })
})
