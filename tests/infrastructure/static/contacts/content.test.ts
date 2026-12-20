import {describe, expect, it} from "vitest"
import {CONTACTS} from "@/infrastructure/static/contacts"


describe("static contacts content", () => {
    /** Test that there is exactly one contact of each kind */
    it("test_contacts_content_with_every_kind_and_expect_single_entry", () => {
        // Collect the kinds in a fixed order
        const kinds = CONTACTS.map(contact => contact.kind).sort()

        expect(kinds).toEqual(["email", "github", "linkedin"])
    })
})
