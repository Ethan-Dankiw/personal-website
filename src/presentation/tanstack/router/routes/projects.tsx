import {createFileRoute} from '@tanstack/react-router'
import {Project} from "@/domain/projects/project";
import ProjectSections from "@/presentation/ui/projects/project-sections";

export const Route = createFileRoute('/projects')({
    component: RouteComponent,
})

/**
 * The projects being displayed on the website
 *
 * A project with a private repository has no link
 */
const PROJECTS: readonly Project[] = [
    {
        identifier: "rust-minecraft",
        name: "Rust Minecraft",
        status: "in-progress",
        description: "A Minecraft clone written in Rust, to be rendered with Vulkan. Built with domain-driven design and a hexagonal architecture, and still at an early stage.",
        tags: ["rust", "vulkan"],
    },
    {
        identifier: "time-keeper",
        name: "TimeKeeper",
        status: "in-progress",
        description: "A command line time tracker that records elapsed time as auditable timestamps. It runs any number of timers at once, and their history can be inspected, corrected and checked for tampering.",
        tags: ["rust", "cli"],
    },
    {
        identifier: "big-integer",
        name: "BigInteger",
        status: "in-progress",
        description: "A big integer that bit packs 4-bit digits into bytes, shorts, ints and longs, using the longest match first. For example, 6 digits are stored in a short (4 digits) and a byte (2 digits).",
        tags: ["java", "bit packing"],
    },
    {
        identifier: "rust-hotkey",
        name: "RustHotkey",
        status: "in-progress",
        description: "A successor to RustMacro with a better project design. Heavily in progress.",
        tags: ["rust", "cli"],
    },
    {
        identifier: "mocha",
        name: "MochA",
        status: "completed",
        description: "An AI mock interview simulator, built with a team at UniHack 2026. It follows your live code while conducting a voice interview, then scores your performance.",
        link: "https://github.com/Ethan-Dankiw/MochA",
        image: [
            {
                source: "/projects/mocha-1.png",
                title: "Home page in light mode",
                description: "The landing page, which introduces the AI mock technical interviewer and invites you to log in.",
            },
            {
                source: "/projects/mocha-2.png",
                title: "Home page in dark mode",
                description: "The same landing page after switching to the dark theme.",
            },
        ],
        tags: ["typescript", "next auth", "next.js", "ai", "hackathon"],
    },
    {
        identifier: "media-blocker",
        name: "MediaBlocker",
        status: "completed",
        description: "Stops the screen from sleeping while any media player is playing, on Linux with KDE Plasma. A proof of concept for learning Rust.",
        image: [
            {
                source: "/projects/media-blocker-1.png",
                title: "Sleep blocked while media plays",
                description: "The KDE Power Management panel, showing the monitor blocking sleep and screen locking because media is playing.",
            },
            {
                source: "/projects/media-blocker-2.png",
                title: "Tray icon states",
                description: "The cup is green while actively blocking, yellow while inactive and red when the blocker is disabled.",
            },
        ],
        link: "https://github.com/Ethan-Dankiw/MediaBlocker",
        tags: ["rust", "linux"],
    },
    {
        identifier: "rust-macro",
        name: "RustMacro",
        status: "completed",
        description: "Runs programmed macros on Wayland through a virtual keyboard and mouse. A proof of concept for learning Rust.",
        link: "https://github.com/Ethan-Dankiw/RustMacro",
        tags: ["rust", "linux", "wayland"],
    },
    {
        identifier: "paxos",
        name: "Paxos Consensus",
        status: "completed",
        description: "An implementation of the Paxos consensus algorithm for a Distributed Systems course.",
        link: "https://github.com/Ethan-Dankiw/2025DS-Assignment03",
        tags: ["java", "distributed systems"],
    },
    {
        identifier: "a-star",
        name: "A* Pathfinding",
        status: "completed",
        description: "The A* pathfinding algorithm implemented in TypeScript and run in the browser.",
        link: "https://github.com/Ethan-Dankiw/AStar",
        tags: ["typescript", "algorithms"],
    },
];

function RouteComponent() {
    return (
        <ProjectSections projects={PROJECTS} />
    )
}
