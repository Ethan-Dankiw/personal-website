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
        writeUp: {
            problem: [
                "I have been a huge fan of Minecraft for over 10 years, and I have always wondered what it takes to create a game like it. A block game is deceptively simple until you look at rendering, data oriented design, the CPU and GPU optimisations needed to raise the frame rate, and the shaders behind the visuals. All of it interested me, but it seemed far out of reach, and I wanted to give it my best shot.",
                "I chose Rust because it is low level and I want to understand it better, and I have not been a huge fan of C++ pointers. I also really like how it separates structs from their implementations, and how it handles errors with results.",
                "I had been interested in Vulkan for a while, and I did not want to use an engine or OpenGL because I want to understand how everything works. Using what someone else wrote would have been quicker, but it would only be kicking the can down the road, since I would still need to understand how that engine or renderer worked.",
            ],
            design: [
                "It is a Rust workspace following domain-driven design and a hexagonal architecture, with the renderer in a crate of its own. I am talking to Vulkan through vulkanalia, with as few layers between the game and the GPU as is reasonable.",
                "Vulkan needs unsafe code, so the renderer is the only crate allowed to use it, and none of the Vulkan types appear in its public interface. Each Vulkan object is wrapped in its own type, with its own errors, and is destroyed when it is dropped.",
                "The shaders are written in Slang and compiled while the project builds, so a broken shader fails the build instead of the game. In debug builds, the Vulkan validation messages go to the logger.",
                "So far it opens a window and sets Vulkan up as far as the images it will draw into. Nothing is drawn yet, and the game itself has not been started.",
            ],
            lessons: [
                "Vulkan has been harder than I expected, because there is just so much to do. I understand that it is not meant to do things for you and that everything is explicit, but I did not realise how much goes into drawing a few pixels to the screen with the GPU.",
                "I have not reached the meat of the project yet, and the renderer is not finished, so it is too early to say what I would do differently.",
            ],
        },
        tags: [TAGS.rust, TAGS.vulkan, TAGS.personal],
    },
    {
        identifier: "time-keeper",
        name: "Time Keeper",
        status: "in-progress",
        description: "A command line time tracker, being built to record elapsed time as auditable timestamps. It is designed to run any number of timers at once, and to let their history be inspected, corrected and checked for tampering.",
        writeUp: {
            problem: [
                "I wanted something simple for tracking time from the command line. I should be able to pause partway through, go and do something else, whether that is tracked or not, and resume where I left off without the pause counting towards the total. Several timers should be able to run at once.",
                "I also wanted to see how the time was spent, not just how much. A single 2 hour block means something different from 8 separate blocks of 15 minutes, so each timer keeps an audit history. What has been logged can never be changed, and every correction is logged as well.",
                "Finally, timers and their history should be saved to disk, so that I could restart my computer, or move them to another machine, and carry on as if nothing had happened.",
            ],
            design: [
                "It is a Rust workspace split into domain, application, infrastructure, presentation and bootstrap crates, following domain-driven design and a hexagonal architecture. Dependencies only point inwards and the domain has none at all, which a script checks in continuous integration.",
                "The compiler and Clippy enforce the rules I care most about: unsafe code is forbidden, and unwrapping, unchecked arithmetic and unchecked casts are errors. Time is stored as whole nanoseconds, with no floating point.",
                "Entries are found by identifier or name using exact, prefix and then full text matching. A settings file chooses the order, and every problem in it is reported at once rather than one at a time. When more than one entry matches, the search returns all of them instead of guessing.",
                "No timer counts up in the background every second. The design only stores system timestamps and works out the duration from them, so running many timers at once costs nothing extra.",
                "The system clock cannot be trusted on its own, so the plan is to record the boot clock alongside it and mark a period as disputed when the two disagree. Each entry will also carry its own SHA-256 hash chain.",
                "So far the time and identity types, the search, the settings loading and the command definitions are built, with over 900 tests. The command line itself, saving and the history come next.",
            ],
            lessons: [
                "Configuration was much harder than I anticipated. I had to decide which options the application would actually use, read them into a raw form that is parsed but not yet verified, and write my own parser for the file.",
                "I started with TOML and switched to JSON, which I believe suits a configuration built around objects. It also leaves the option of saving the settings to, or downloading them from, a server later, since JSON is what HTTP APIs usually use.",
                "Next time I would build the core of the system first, with the configuration hard coded, and only write a configuration loader and parser once something was working.",
            ],
        },
        tags: [TAGS.rust, TAGS.commandLine, TAGS.personal],
    },
    {
        identifier: "big-integer",
        name: "Big Integer",
        status: "in-progress",
        description: "A big integer that bit packs 4-bit digits into bytes, shorts, ints and longs, using the longest match first. For example, 6 digits are stored in a short (4 digits) and a byte (2 digits).",
        writeUp: {
            problem: [
                "I tutored Applied Data Structures (COMP 2026), an online course at Adelaide University, where the first coding assignment was to create a big integer class that could store numbers of any length, then add, subtract, multiply and divide them. I wanted to give it a go myself.",
                "Most students used an array list of integers with one digit in each. A digit is at most 9, which is 1001 in binary and needs only 4 bits, so 28 of the 32 bits in every integer were always going to be zero. I wanted to use bit shifting to store the digits more efficiently.",
                "Packing 8 digits into each integer is not enough on its own, since a 9th digit would need a second integer that is mostly empty. So I wanted the data type to change with the number of digits: 9 digits become an integer and a byte, leaving only 4 bits unused.",
            ],
            design: [
                "Each digit is packed into 4 bits, so a byte holds 2 digits, a short holds 4, an int holds 8 and a long holds 16. A shared abstract buffer handles the validation and counting, and each size only implements how digits are moved in and out with shifts and masks.",
                "A number is split into as many longs as possible, and whatever is left over goes into an int, a short and a byte as needed, so only as many buffers are used as the digits require.",
                "So far the four buffer types are built and tested, and numbers can be created from strings. Addition is only partly written: it does not yet keep the final carry or handle numbers of different lengths.",
            ],
            lessons: [
                "Addition is where this design costs the most. I am no longer working with plain integers, so each digit has to be extracted from its data type before it can be added, and the result may need different types from the numbers going in. A 7 digit number is held in two shorts, but if adding to it makes 8 digits, they should merge into a single integer.",
                "That is the trade-off: the design is more complex, in exchange for using less memory.",
                "If I did it again, I would not use a generic abstract buffer class, since it stores the digits as boxed primitives. I would also write it in a catalogue style rather than a registry style, where the choice between implementations is fixed at compile time instead of being made at runtime.",
            ],
        },
        tags: [TAGS.java, TAGS.personal],
    },
    {
        identifier: "rust-hotkey",
        name: "Rust Hotkey",
        status: "in-progress",
        description: "A successor to RustMacro with a better project design. Heavily in progress.",
        writeUp: {
            problem: [
                "I wanted an AutoHotkey like application that I could use to program macros, but on Linux, and even more so on Wayland, I could not find any existing software. So I decided to create my own. The macros I use were first made for Stardew Valley, mainly for animation cancelling, and grew over time.",
                "RustMacro was my first attempt, a proof of concept for learning Rust that I only ever intended to work on my own machine. RustHotkey is a fresh start with a proper design.",
            ],
            design: [
                "It is a Rust workspace split into domain, application, infrastructure and command line crates. Unsafe code is forbidden, and unwrapping, panicking and unchecked indexing are errors.",
                "Events from the Linux kernel arrive as three plain numbers, which are turned into strongly typed keys, pointer movements and scrolls. Anything that is not understood is kept as it was, so converting back never loses information and it can still be passed on.",
                "The details of the kernel matter. It can report that it dropped events, after which the tracked state of keys can no longer be trusted, and its high resolution scroll events are deliberately left uninterpreted, as they would count every scroll twice.",
                "Listening is a port that covers every device at once and only reports what the devices emit, leaving interpretation to whatever receives it, along with a handle that can stop it from another thread.",
                "So far the input, device and identity types and the listener port are built, with over 200 tests. The adapter that reads from real devices and the command line itself come next.",
            ],
            lessons: [
                "RustMacro felt too simple. Lots of things were hard coded and there was no room to expand, registering macros felt clunky, and I was logging with println because I did not know about loggers yet. The architecture was object oriented rather than domain oriented, so files were scattered everywhere.",
                "Threading was done haphazardly. I attempted an event bus, but used it with a single consumer, when an event bus is best suited to many producers and many consumers. It was also limited to reading one mouse and one keyboard, so I could not use two keyboards, or a mouse on its own.",
                "I also want a better way to program the macros themselves, since relative mouse movement alone only goes so far.",
                "This time I am putting more thought into making it expandable, and designing with a GUI in mind.",
            ],
        },
        tags: [TAGS.rust, TAGS.commandLine, TAGS.personal],
    },
    {
        identifier: "mocha",
        name: "MochA",
        status: "completed",
        description: "An AI mock interview simulator, built with a team at UniHack 2026. It follows your live code while conducting a voice interview, then scores your performance.",
        writeUp: {
            problem: [
                "Most computer science students can solve an algorithm on a whiteboard, but freeze when they have to think aloud in a real interview, or struggle to explain their choices under scrutiny.",
                "My team built MochA at UniHack 2026 to practise exactly that: an interviewer that talks to you and watches your code while you write it.",
            ],
            design: [
                "MochA is a Next.js application in TypeScript, built by a team over a weekend. My part was the code editor, the chat with the interviewer and most of what connects the two.",
                "I put the Monaco editor in the browser with its own light and dark themes, then built the chat sidebar beside it. Each message carries the current contents of the editor, so the interviewer follows the solution as it develops rather than only seeing the final answer.",
                "For voice, I used layered React contexts with small bridges between them: a finished transcription is sent as a chat message, and each reply is handed to text to speech. None of the three has to know about the others. The timer works the same way, so starting it opens the interview and running out asks for a grade.",
                "Behind that, I loaded LeetCode questions into SQLite so one can be picked by difficulty, and built signing in with server functions and a signed session cookie, along with a context that updates the page as soon as someone logs in or out.",
                "My teammates started the voice features and the timer, and built the progress tracking and profile page, among other things.",
            ],
            lessons: [
                "I learned to code under pressure, and to make quick decisions about what was necessary for a minimum viable product and what could be pushed back as a quality of life feature.",
            ],
        },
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
        writeUp: {
            problem: [
                "I had recently switched from Windows to Linux, running EndeavourOS with KDE Plasma, and noticed that my screen would still go to sleep while I was watching a video or listening to music. Games blocked it from sleeping, but Spotify, VLC and YouTube tabs did not.",
                "I decided to use it to learn Rust for the first time, and to build something that blocks sleep whenever any media is playing.",
            ],
            design: [
                "It talks to the desktop over D-Bus. It finds media players through the MPRIS interface they share, and asks the screen saver service to hold off while at least one of them is playing.",
                "My first version checked every 3 seconds. It now waits for signals instead, so it only does work when a player appears, disappears or changes what it is doing.",
                "A system tray icon shows whether it is blocking, idle or manually disabled.",
            ],
            lessons: [
                "Shared state was one of the harder parts of this first Rust project.",
                "So was D-Bus. I did not know it existed, and had thought that processes talked to each other through hosts and ports.",
            ],
        },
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
        writeUp: {
            problem: [
                "I wanted an AutoHotkey like application to program macros with, but on Linux, and even more so on Wayland, I could not find one. So I decided to create my own, first for animation cancelling in Stardew Valley.",
            ],
            design: [
                "Wayland does not let a program send input to the real hardware, so RustMacro creates a virtual keyboard and mouse that Linux treats as physical devices.",
                "Threads read the chosen keyboard and mouse and send their key presses to the main loop, which looks up the macro registered to that key. Macros either run once or repeat until their key is pressed again.",
            ],
            lessons: [
                "I am proud that it actually works. It is janky, but it does the job I designed it for, and I still use it to this day.",
                "Building it meant dealing with low level input events and handling macros programmatically.",
            ],
        },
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
        writeUp: {
            problem: [
                "The assignment for a Distributed Systems course was to have a council agree on a leader using the Paxos algorithm, even when members are slow to reply or their messages are lost.",
            ],
            design: [
                "A name server registers each council member, shares the network configuration and uses heartbeats to drop members that stop responding. The members then run the election between themselves over sockets, and a proposal needs a majority to pass.",
                "Messages are signed and their contents encrypted with RSA keys exchanged during registration, and are read by a JSON parser I wrote for the project.",
                "A network simulator gives each member a profile, from reliable through to slow and failing, so the algorithm can be tested against delays and lost messages.",
            ],
            lessons: [
                "The hardest part was getting the network configuration to the council members. I did not want each one to read its own copy, since a member could become isolated if its configuration drifted.",
                "Instead, the name server holds the available hosts and ports. Members request one, and the others are told how to reach the new member.",
            ],
        },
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
        description: "An attempt at the A* pathfinding algorithm, written from scratch in TypeScript and run in the browser.",
        writeUp: {
            problem: [
                "I set out to create A* without any external resources: no Google, no nothing. It may not be perfect, but I built up a path finding algorithm incrementally.",
            ],
            design: [
                "It runs in the browser, drawing a grid of walls on a canvas and searching from the start to the goal, and then from the goal back to the start.",
                "At each step it moves to the unexplored neighbour closest to the goal in a straight line. It does not yet count the distance already travelled, which full A* needs to guarantee the shortest path, so the two searches can find routes of different lengths.",
            ],
            lessons: [
                "I would redesign it to be more user friendly. Rather than painting the whole path at once, it would let you step through the algorithm and see which cells have been explored, which are queued, and in what order they will be explored next.",
            ],
        },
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