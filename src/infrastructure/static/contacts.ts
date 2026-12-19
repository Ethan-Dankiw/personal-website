import type {Contact} from "@/domain/contact/contact";

/** Represents the address email is sent to */
const EMAIL_ADDRESS = "ethan.dankiw@protonmail.com"

/** Represents the username of the LinkedIn profile */
const LINKEDIN_USERNAME = "ethan-dankiw"

/** Represents the username of the GitHub profile */
const GITHUB_USERNAME = "ethan-dankiw"

/** The ways to get in touch, in the order they are shown */
export const CONTACTS: readonly Contact[] = [
    {
        kind: "email",
        name: "Email",
        handle: EMAIL_ADDRESS,
        purpose: "Best for opportunities and longer conversations.",
        link: `mailto:${EMAIL_ADDRESS}`,
    },
    {
        kind: "linkedin",
        name: "LinkedIn",
        handle: LINKEDIN_USERNAME,
        purpose: "Best for connecting and seeing my background.",
        link: `https://linkedin.com/in/${LINKEDIN_USERNAME}`,
    },
    {
        kind: "github",
        name: "GitHub",
        handle: GITHUB_USERNAME,
        purpose: "Best for seeing my code and asking about a project.",
        link: `https://github.com/${GITHUB_USERNAME}`,
    },
];
