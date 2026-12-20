import type {Project} from "@/domain/projects/project";
import {TAGS} from "@/infrastructure/static/project-tags";


/**
 * The projects being displayed on the website
 *
 * A project with a private repository has no link
 */
export const PROJECTS: readonly Project[] = [
    {
        identifier: "rust-minecraft",
        name: "Rust Minecraft",
        status: "in-progress",
        description: "A Minecraft clone written in Rust, to be rendered with Vulkan. Built with domain-driven design and a hexagonal architecture, and still at an early stage.",
        tags: [TAGS.rust, TAGS.vulkan, TAGS.personal],
    },
    {
        identifier: "time-keeper",
        name: "TimeKeeper",
        status: "in-progress",
        description: "A command line time tracker that records elapsed time as auditable timestamps. It runs any number of timers at once, and their history can be inspected, corrected and checked for tampering.",
        tags: [TAGS.rust, TAGS.commandLine, TAGS.personal],
    },
    {
        identifier: "big-integer",
        name: "BigInteger",
        status: "in-progress",
        description: "A big integer that bit packs 4-bit digits into bytes, shorts, ints and longs, using the longest match first. For example, 6 digits are stored in a short (4 digits) and a byte (2 digits).",
        tags: [TAGS.java, TAGS.personal],
    },
    {
        identifier: "rust-hotkey",
        name: "RustHotkey",
        status: "in-progress",
        description: "A successor to RustMacro with a better project design. Heavily in progress.",
        tags: [TAGS.rust, TAGS.commandLine, TAGS.personal],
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
        tags: [TAGS.typescript, TAGS.nextJs, TAGS.sqlite, TAGS.hackathon],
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
        tags: [TAGS.rust, TAGS.dbus, TAGS.linux, TAGS.personal],
    },
    {
        identifier: "rust-macro",
        name: "RustMacro",
        status: "completed",
        description: "Runs programmed macros on Wayland through a virtual keyboard and mouse. A proof of concept for learning Rust.",
        image: [
            {
                source: "/projects/rust-macro-1.png",
                title: "Start-up log",
                description: "The configured input devices being loaded, each macro registered to its key, and the listener and macro threads starting.",
            },
        ],
        link: "https://github.com/Ethan-Dankiw/RustMacro",
        tags: [TAGS.rust, TAGS.linux, TAGS.wayland, TAGS.personal],
    },
    {
        identifier: "paxos",
        name: "Paxos Consensus",
        status: "completed",
        description: "An implementation of the Paxos consensus algorithm for a Distributed Systems course.",
        image: [
            {
                source: "/projects/paxos-1.png",
                title: "Name server",
                description: "The name server performing a public key handshake with four council members, then sending each of them the network configuration.",
            },
            {
                source: "/projects/paxos-2.png",
                title: "Proposer",
                description: "A council member running two elections: a quorum is reached, the leader is accepted and the result is announced to every member.",
            },
            {
                source: "/projects/paxos-3.png",
                title: "Acceptor",
                description: "Another council member answering each proposal with a promise, accepting the leader and then learning the result.",
            },
        ],
        link: "https://github.com/Ethan-Dankiw/2025DS-Assignment03",
        tags: [TAGS.java, TAGS.university],
    },
    {
        identifier: "a-star",
        name: "A* Pathfinding",
        status: "completed",
        description: "The A* pathfinding algorithm implemented in TypeScript and run in the browser.",
        image: [
            {
                source: "/projects/astar-1.png",
                title: "Searching from both ends",
                description: "The green route was searched from the start and the red route from the goal, each going around the walls a different way.",
            },
        ],
        link: "https://github.com/Ethan-Dankiw/AStar",
        tags: [TAGS.typescript, TAGS.personal],
    },
];