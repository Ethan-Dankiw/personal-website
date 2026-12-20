import type {ProjectTag} from "@/domain/projects/project-tag";

/** Every tag a project can have, written once so that projects cannot spell one differently */
export const TAGS = {
    // Languages
    java: {name: "Java", category: "language"},
    rust: {name: "Rust", category: "language"},
    typescript: {name: "TypeScript", category: "language"},

    // Libraries, frameworks and interfaces
    dbus: {name: "D-Bus", category: "technology"},
    nextJs: {name: "Next.js", category: "technology"},
    sqlite: {name: "SQLite", category: "technology"},
    vulkan: {name: "Vulkan", category: "technology"},

    // Where it runs
    commandLine: {name: "Command line", category: "platform"},
    linux: {name: "Linux", category: "platform"},
    wayland: {name: "Wayland", category: "platform"},

    // The setting it was built in
    hackathon: {name: "Hackathon", category: "context"},
    university: {name: "University", category: "context"},
    personal: {name: "Personal", category: "context"},
} as const satisfies Record<string, ProjectTag>
