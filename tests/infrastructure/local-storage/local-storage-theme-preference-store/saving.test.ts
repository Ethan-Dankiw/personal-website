import {describe, expect, it} from "vitest"
import {LocalStorageThemePreferenceStore} from "@/infrastructure/local-storage/local-storage-theme-preference-store"
import {memoryStorage, refusedStorage} from "./fixtures"


describe("local storage theme preference store saving", () => {
    /** Test that saving reports success */
    it("test_local_storage_theme_preference_store_saving_with_preference_and_expect_success", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(() => memoryStorage())

        // Save a preference
        const outcome = store.save("light")

        // Compare the whole outcome
        expect(outcome).toEqual({ok: true, value: undefined})
    })

    /** Test that a save replaces the preference saved before it under the same key */
    it("test_local_storage_theme_preference_store_saving_with_earlier_preference_and_expect_replaced", () => {
        // Start with an earlier choice
        const storage = memoryStorage({"theme-preference": "dark"})
        const store = new LocalStorageThemePreferenceStore(() => storage)

        // Save over it
        store.save("light")

        // Only the new choice remains
        expect(storage.getItem("theme-preference")).toBe("light")
        expect(storage.length).toBe(1)
    })

    /** Test that refused storage is reported, not thrown */
    it("test_local_storage_theme_preference_store_saving_with_refused_storage_and_expect_unwritable_storage_error", () => {
        // Create the store over the storage
        const store = new LocalStorageThemePreferenceStore(refusedStorage)

        // Save a preference
        const outcome = store.save("dark")

        // Compare the whole outcome
        expect(outcome).toEqual({ok: false, error: {kind: "UnwritableStorage", preference: "dark", reason: "Error: access denied"}})
    })
})
