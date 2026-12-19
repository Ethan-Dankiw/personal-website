/** Represents the service a contact is reached through */
export type ContactKind = "email" | "linkedin" | "github"

/** Represents a way to get in touch */
export type Contact = {
    /** The service, of which there is one contact each */
    readonly kind: ContactKind;
    /** The name of the service */
    readonly name: string;
    /** The address or username to reach me by */
    readonly handle: string;
    /** When this is the best way to get in touch */
    readonly purpose: string;
    /** Where the contact can be opened */
    readonly link: string;
}
