import {describe, expect, it} from "vitest"
import {LocalStorageThemePreferenceStore} from "@/infrastructure/local-storage/local-storage-theme-preference-store"
import {memoryStorage, refusedStorage} from "./fixtures"


describe("local storage theme preference store reading", () => {
    /** Test that nothing saved reads as no preference */
    it("test_local_storage_theme_preference_store_reading_with_nothing_saved_and_expect_success", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(() => memoryStorage())

        // Read the preference
        const outcome = store.read()

        // Compare the whole outcome
        expect(outcome).toEqual({ok: true, value: undefined})
    })

    /** Test that a saved preference is read back */
    it("test_local_storage_theme_preference_store_reading_with_saved_preference_and_expect_success", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(() => memoryStorage({"theme-preference": "dark"}))

        // Read the preference
        const outcome = store.read()

        // Compare the whole outcome
        expect(outcome).toEqual({ok: true, value: "dark"})
    })

    /** Test that unknown saved text is reported */
    it("test_local_storage_theme_preference_store_reading_with_unknown_text_and_expect_unknown_stored_preference_error", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(() => memoryStorage({"theme-preference": "sepia"}))

        // Read the preference
        const outcome = store.read()

        // Compare the whole outcome
        expect(outcome).toEqual({ok: false, error: {kind: "UnknownStoredPreference", text: "sepia"}})
    })

    /** Test that refused storage is reported, not thrown */
    it("test_local_storage_theme_preference_store_reading_with_refused_storage_and_expect_unreadable_storage_error", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(refusedStorage)

        // Read the preference
        const outcome = store.read()

        // Compare the whole outcome
        expect(outcome).toEqual({ok: false, error: {kind: "UnreadableStorage", reason: "Error: access denied"}})
    })
})
