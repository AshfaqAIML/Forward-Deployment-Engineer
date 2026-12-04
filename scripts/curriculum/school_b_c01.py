COURSE = {
    "title": "Computer Systems and How Software Runs: From Bits to the Browser",
    "stage": 1,
    "track": "Core",
    "description": (
        "This course builds the machine-level mental models that every later course silently assumes. Learners start "
        "with bits, binary and the hardware roles of CPU, memory and storage, then climb through data encodings, "
        "operating systems, files and permissions to the internet and the web. Along the way they explore real "
        "systems with a system monitor and view-only browser developer tools, never writing any code. The course "
        "closes by following one web request from pressing Enter on a URL to a fully rendered page, retold for a "
        "non-technical customer as the final project."
    ),
    "study": [
        "Binary numbers, bits, bytes and hexadecimal as the computer's native language",
        "The roles of CPU, RAM and storage in executing a program",
        "How text, images, sound and files are encoded as bytes",
        "What an operating system manages: processes, files, users and permissions",
        "Software installation, updates, drivers and a basic troubleshooting method",
        "Networks, IP addresses, packets, bandwidth and latency",
        "URLs, DNS, HTTP and how a browser renders a page",
        "Everyday internet services: email, ticketing, SaaS, streaming and cloud sync",
    ],
    "why_fde": (
        "An FDE diagnoses problems on machines and networks they barely control and explains them to non-technical "
        "customers in plain language. Every deployment conversation about storage sizes, server capacity, browser "
        "requirements or connectivity assumes the models built in this course. Learners who can narrate what a "
        "computer is actually doing earn customer trust from the first meeting."
    ),
    "prerequisites": [],
    "tech": [
        "Windows, macOS and Ubuntu Linux",
        "Browser developer tools (view-only)",
        "A calculator app or Python-free binary exercises",
        "System monitor / Task Manager",
    ],
    "outcomes": [
        "Explain how computers represent numbers, text, images and sound as bits",
        "Describe the roles of CPU, RAM and storage when a program runs",
        "Read file sizes, memory usage and hexadecimal values without confusion",
        "Explain what an operating system manages and compare Windows, macOS and Linux",
        "Navigate filesystems with absolute and relative paths and manage archives",
        "Reason about users, permissions and how software gets installed and updated",
        "Trace a web request from URL entry through DNS and HTTP to a rendered page",
        "Map the everyday internet services a company relies on onto one mental picture",
    ],
    "assessments": [
        "Knowledge checks after each chapter: short-answer questions on binary, hardware, OS and network concepts",
        "A binary and encoding workout: convert numbers, decode a text encoding and explain the results",
        "A system exploration lab report: processes, memory and disk observed on the learner's own machine",
        "A page-load walkthrough: label every step of one web request observed in view-only developer tools",
        "Course project: the Explain-It-to-the-Customer Walkthrough, graded with a rubric on accuracy, clarity and audience fit",
    ],
    "assignments": [
        "Convert numbers to binary on paper and verify byte-based file sizes on your own machine",
        "Observe CPU, memory and disk activity while opening a large application, and write up what changed",
        "Reorganize a messy folder tree using path conventions, then package it as a zip archive",
        "Dissect three real URLs and document what each part tells the browser",
        "Record one browser page load with view-only developer tools and annotate each step of the journey",
    ],
    "project": "Explain-It-to-the-Customer Walkthrough - a written, illustrated explanation of what happens between pressing Enter on a URL and seeing a rendered page, aimed at a non-technical customer.",
    "modules": [
        {
            "title": "How Computers Represent and Process Information",
            "description": (
                "This module starts at the bottom of the computing stack: what a bit is, how bits become numbers, "
                "and how the CPU, memory and storage turn those numbers into running programs. Learners then meet "
                "the encodings that store text, images and sound as bytes. Everything is anchored in hands-on "
                "exploration, from paper-based binary counting games to watching a live system monitor."
            ),
            "purpose": "Build accurate mental models of bits, binary and the hardware roles, so every later technical conversation has a solid floor to stand on.",
            "concepts": [
                "Bits, binary counting and place values",
                "Bytes and the 1024-based size scale from kilobytes to terabytes",
                "Hexadecimal as a compact way to write binary",
                "CPU as instruction follower, RAM as fast working memory, disks and SSDs as persistent storage",
                "The journey from a double-click to a running process",
                "Encodings for text, images and sound",
                "Files as labeled byte containers",
            ],
            "why": "Learners who know what the machine is actually doing can explain system behavior to customers instead of guessing.",
            "prerequisites": [
                "Basic arithmetic and comfort with place values",
                "Everyday computer use: opening apps and files",
            ],
            "objectives": [
                "Convert small numbers between decimal and binary and explain place values",
                "Explain why file and memory sizes use 1024-based units",
                "Describe what the CPU, RAM and storage each do when a program runs",
                "Explain how text, images and sound become bytes",
                "Read hexadecimal values such as color codes without intimidation",
            ],
            "activities": [
                "Binary counting and conversion workout with paper cards",
                "System monitor safari: watch CPU and memory change while opening apps",
                "Encoding decoder ring: map characters, pixels and samples to bytes",
                "File inspection lab: match headers, sizes and extensions of real files",
            ],
            "competencies": [
                "Can convert between decimal and binary for small numbers",
                "Can explain the difference between memory and storage to a non-technical listener",
                "Can read file sizes and hexadecimal values in everyday tools",
                "Can narrate what happens from double-click to running program",
                "Can identify which hardware resource a symptom points to",
            ],
            "chapters": [
                {
                    "title": "Binary, Bits and How Computers Count",
                    "description": (
                        "This chapter grounds all of computing in one idea: everything inside a machine is a pattern "
                        "of on/off states. Learners count in binary, learn why sizes jump in steps of 1024, and meet "
                        "hexadecimal as a shorthand for bit patterns. The chapter is deliberately hands-on, with "
                        "paper-based counting games instead of code."
                    ),
                    "understand": "Learners will understand that bits are the raw material of all software and that binary and hexadecimal are just ways of writing patterns of bits.",
                    "why": "Every later concept, from memory sizes to network addresses, leans on binary thinking.",
                    "topics": [
                        "What a bit is: on/off states and how hardware holds them",
                        "Counting in binary with place values",
                        "Bytes as 8-bit groups and the 1024-based size scale",
                        "Hexadecimal as compact binary: reading values without fear",
                        "Where binary shows up in daily computing: colors, sizes and addresses",
                    ],
                    "terms": [
                        "bit", "binary", "byte", "kilobyte, megabyte, gigabyte, terabyte",
                        "hexadecimal", "nibble", "place value", "base-2",
                    ],
                    "examples": [
                        "Counting to 16 in binary on paper and spotting the doubling pattern",
                        "Why a 1 TB drive shows about 931 GB in the operating system",
                        "Hex color codes such as FF6600 decoded into red, green and blue channels",
                    ],
                    "demos": [],
                    "applications": [
                        "Reading storage and memory sizes in product specifications",
                        "Interpreting color codes when matching brand colors in documents",
                        "Recognizing hexadecimal in serial numbers and error codes",
                    ],
                    "exercises": [
                        "Convert ten decimal numbers to binary and back, then time yourself",
                        "Sort a mixed list of file sizes from bytes to terabytes",
                        "Decode five hex color codes into their channel values",
                    ],
                    "prerequisites": ["None - this is the entry point of the course"],
                    "outcomes": [
                        "Define what a bit and a byte are",
                        "Convert small numbers between decimal and binary",
                        "Explain why digital sizes scale by 1024",
                        "Read hexadecimal values with confidence",
                    ],
                    "lessons": [
                        {
                            "title": "What a Bit Is: On, Off and Everything a Computer Stores",
                            "description": (
                                "The lesson opens the course with the smallest unit of computing: a single on/off "
                                "state that can live in a switch, a magnet or a tiny voltage. Learners see how "
                                "stacking these humble states gives a machine everything it stores."
                            ),
                            "concepts": ["A bit as one of two states", "Physical carriers of bits", "Bits as the common denominator of all data"],
                            "topics": [
                                "Definition of a bit: one of two possible states",
                                "How transistors, magnets and voltages hold bit patterns",
                                "Why two states beat ten states for reliability",
                                "From one bit to everything a computer knows",
                            ],
                            "objectives": [
                                "Define a bit in one sentence a customer would understand",
                                "Name three physical ways machines store bits",
                                "Explain why binary states make hardware reliable",
                            ],
                            "terms": ["bit", "transistor", "state", "binary"],
                            "examples": [
                                "A light switch as a two-state device",
                                "Counting all possible patterns of four bits on paper",
                            ],
                            "demos": [],
                            "activities": [
                                "List five devices in the room and identify what could hold one bit in each",
                            ],
                            "outcome": "The learner can explain what a bit is and why every kind of data reduces to bits.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Counting in Binary: Place Values From 1 to 255",
                            "description": (
                                "Starting from decimal place values learners already know, this lesson builds binary "
                                "counting column by column until an entire byte is filled. A card-flipping game makes "
                                "the mechanics physical and memorable."
                            ),
                            "concepts": ["Place value in base 10 and base 2", "The binary counting sequence"],
                            "topics": [
                                "Decimal place values as a warm-up",
                                "Powers of two as binary place values",
                                "Counting 0 to 15 in binary and spotting the doubling pattern",
                                "Filling a full byte: the range 0 to 255",
                            ],
                            "objectives": [
                                "Convert decimal numbers to binary using place values",
                                "Convert binary numbers back to decimal",
                                "Predict the next number in a binary sequence",
                            ],
                            "terms": ["place value", "base-2", "power of two", "most significant bit"],
                            "examples": [
                                "Binary cards or fingers used to count from 0 to 31",
                                "Writing the numbers 5, 10 and 42 in binary",
                            ],
                            "demos": [],
                            "activities": [
                                "Play a binary card-flipping game: count from 0 to 31, then race to represent 20",
                            ],
                            "outcome": "The learner can convert small numbers between decimal and binary without a calculator.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Bytes, Kilobytes and Why Sizes Jump by 1024",
                            "description": (
                                "Bytes group eight bits into a usable, character-sized unit, and from there digital "
                                "sizes climb in steps of 1024 rather than 1000. The lesson explains the scale from "
                                "kilobytes to terabytes and why a bought drive never shows its full label size."
                            ),
                            "concepts": ["The byte as 8 bits", "The 1024-based size scale", "Label size versus reported size"],
                            "topics": [
                                "Why eight bits became the standard byte",
                                "Kilobytes through terabytes and what each one holds",
                                "The 1024 versus 1000 mismatch between manufacturers and operating systems",
                                "Reading size numbers in file managers and phone settings",
                            ],
                            "objectives": [
                                "Explain why one kilobyte is 1024 bytes",
                                "Estimate how many photos or songs fit in a gigabyte",
                                "Reconcile a drive label with the size the operating system reports",
                            ],
                            "terms": ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte"],
                            "examples": [
                                "A 500 GB drive showing roughly 465 GB of usable space",
                                "Sizing a customer document library from file counts and average sizes",
                            ],
                            "demos": [],
                            "activities": [
                                "Inspect the sizes of ten real files and rank them from bytes to gigabytes",
                            ],
                            "outcome": "The learner can read and compare digital sizes and explain the 1024 scale to a colleague.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Hexadecimal as Compact Binary: Reading Values Without Fear",
                            "description": (
                                "Hexadecimal compresses four bits into one character, which is why it appears in "
                                "color codes, addresses and system readouts everywhere. Learners practice reading and "
                                "converting hex values with everyday color pickers as the playground."
                            ),
                            "concepts": ["Hexadecimal as base-16", "One hex character as four bits", "Hex in colors and addresses"],
                            "topics": [
                                "Why programmers write binary as hexadecimal",
                                "The digits 0 through F and the 16 values of one character",
                                "Hex color codes: two characters per red, green and blue channel",
                                "Where hex appears: color codes, MAC addresses and error codes",
                            ],
                            "objectives": [
                                "Convert a hex character to its four-bit pattern",
                                "Decode a six-character hex color code into channel strengths",
                                "Recognize hexadecimal in real system output",
                            ],
                            "terms": ["hexadecimal", "nibble", "color code", "MAC address"],
                            "examples": [
                                "Decoding FF6600 into a bright orange",
                                "Reading the MAC address printed on a router label",
                            ],
                            "demos": [],
                            "activities": [
                                "Pick three brand colors, decode their hex codes, then tweak one channel at a time in a color picker and record the effect",
                            ],
                            "outcome": "The learner can read hexadecimal values found in tools and documents without intimidation.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "How Hardware Executes: CPU, Memory and Storage",
                    "description": (
                        "This chapter follows the division of labor inside every computer: the CPU follows "
                        "instructions, RAM holds the work in progress, and disks and SSDs remember everything when "
                        "power is cut. Learners watch these roles live in a system monitor and trace a program from "
                        "double-click to running process."
                    ),
                    "understand": "Learners will understand which hardware component does which job, and why slowness or crashes usually points at one of them.",
                    "why": "Resource complaints like a slow laptop or a full disk are the most common customer conversations an FDE will face.",
                    "topics": [
                        "The CPU as an instruction follower",
                        "RAM as fast, forgetful working memory",
                        "Disks and SSDs as persistent storage",
                        "The journey from double-click to running process",
                        "Reading a system monitor: CPU, memory and disk columns",
                    ],
                    "terms": [
                        "CPU", "core", "clock speed", "RAM", "SSD", "hard drive", "process",
                    ],
                    "examples": [
                        "Opening a photo editor while watching memory climb in Task Manager",
                        "Comparing boot times of an SSD laptop and an old hard-drive machine",
                        "Closing a stuck program that pins the CPU at 100 percent",
                    ],
                    "demos": [],
                    "applications": [
                        "Choosing hardware specifications for a demo machine",
                        "Explaining why adding RAM helps one customer while a new disk helps another",
                    ],
                    "exercises": [
                        "Match five everyday symptoms to the hardware resource each one suggests",
                        "Write one customer-friendly sentence per hardware role",
                        "Annotate a Task Manager screenshot with what each column means",
                    ],
                    "prerequisites": ["Chapter 1: bits, bytes and size units"],
                    "outcomes": [
                        "Describe the roles of CPU, RAM and storage",
                        "Read a system monitor and identify the pressured resource",
                        "Explain the trade-offs between memory and storage",
                        "Narrate what happens from double-click to running process",
                    ],
                    "lessons": [
                        {
                            "title": "The CPU as an Instruction Follower",
                            "description": (
                                "Far from being intelligent, the processor merely fetches and follows billions of "
                                "simple instructions every second. The lesson demystifies cores and clock speeds and "
                                "shows what fast really means in processor terms."
                            ),
                            "concepts": ["The fetch and execute cycle", "Cores and clock speed", "The CPU as simple but fast"],
                            "topics": [
                                "Instructions: the tiny operations a CPU understands",
                                "How multiple cores let many instruction streams run at once",
                                "What clock speed and core counts really mean in advertisements",
                                "Why a fast CPU cannot rescue a slow disk or network",
                            ],
                            "objectives": [
                                "Describe what a CPU does in one plain sentence",
                                "Explain what multiple cores change about performance",
                                "Read a processor specification without being dazzled",
                            ],
                            "terms": ["CPU", "core", "clock speed", "instruction"],
                            "examples": [
                                "A cafe worker taking one simple order at a time, extremely quickly",
                                "A laptop advertisement's processor line translated into plain language",
                            ],
                            "demos": [],
                            "activities": [
                                "Translate a real laptop processor advertisement into language a customer would understand",
                            ],
                            "outcome": "The learner can explain what a CPU does and read processor specifications skeptically.",
                            "hours": 0.75,
                        },
                        {
                            "title": "RAM: Fast Working Memory That Forgets",
                            "description": (
                                "Memory holds the programs and documents in active use and empties the moment power "
                                "is lost. Learners connect that behavior to everyday phenomena like unsaved work "
                                "vanishing and machines feeling faster with more RAM."
                            ),
                            "concepts": ["RAM as working memory", "Volatility: forgetting on power loss", "Memory and multitasking"],
                            "topics": [
                                "What RAM holds during a work session",
                                "Volatility and why unsaved work disappears",
                                "Why memory pressure makes machines feel slow",
                                "Comparing RAM sizes across phones and laptops",
                            ],
                            "objectives": [
                                "Explain why RAM forgets when power is cut",
                                "Describe how low memory shows up as slowness",
                                "Advise when adding RAM is the right fix",
                            ],
                            "terms": ["RAM", "volatile memory", "memory pressure", "swap"],
                            "examples": [
                                "A desk surface that clears completely when the lights go off",
                                "A browser with thirty tabs exhausting the memory of a laptop",
                            ],
                            "demos": [],
                            "activities": [
                                "Open ten browser tabs one at a time and record how memory use climbs in Task Manager or Activity Monitor",
                            ],
                            "outcome": "The learner can explain RAM's role and recognize the symptoms of memory pressure.",
                            "hours": 1,
                        },
                        {
                            "title": "Disks and SSDs: Storage That Remembers",
                            "description": (
                                "Storage devices keep data safe without any power, from spinning hard drives to "
                                "silent SSDs. The lesson contrasts speed, capacity and price, and explains why that "
                                "choice shows up in boot times and file loads."
                            ),
                            "concepts": ["Persistence versus volatility", "Hard drives versus SSDs", "Capacity, speed and price trade-offs"],
                            "topics": [
                                "How SSDs store bits in flash memory",
                                "How hard drives store bits magnetically on spinning platters",
                                "Speed, capacity and cost compared",
                                "Why the disk is so often the real bottleneck",
                            ],
                            "objectives": [
                                "Explain how storage keeps data without power",
                                "Compare an SSD and a hard drive for a given budget",
                                "Identify disk-bound slowness from its symptoms",
                            ],
                            "terms": ["SSD", "hard drive", "flash memory", "read/write speed"],
                            "examples": [
                                "Boot-time comparison between two otherwise identical laptops",
                                "Choosing between 256 GB fast storage and 1 TB slow storage for a video library",
                            ],
                            "demos": [],
                            "activities": [
                                "Check your machine's storage type and free space, and note what a full-disk warning looks like",
                            ],
                            "outcome": "The learner can explain storage technologies and their trade-offs for real purchases.",
                            "hours": 0.75,
                        },
                        {
                            "title": "From Double-Click to Running Process",
                            "description": (
                                "Using the system monitor as a microscope, this lesson traces every step of launching "
                                "an application: the click, the load from disk into memory, and the CPU beginning its "
                                "instruction stream. It closes the chapter's hardware story into one observable journey."
                            ),
                            "concepts": ["Program files on disk", "Loading into memory", "Process creation"],
                            "topics": [
                                "What the double-click triggers: finding the program file",
                                "Copying instructions from storage into RAM",
                                "The operating system creating a process",
                                "Watching a new process appear in Task Manager or Activity Monitor",
                            ],
                            "objectives": [
                                "Narrate the launch of an application in hardware terms",
                                "Observe a process appearing in a system monitor",
                                "Connect the CPU, memory and storage roles in one story",
                            ],
                            "terms": ["process", "load", "launch", "system monitor"],
                            "examples": [
                                "Launching a spreadsheet app while watching a new entry appear in the process list",
                                "A cold start versus reopening an app that was still resident in memory",
                            ],
                            "demos": [],
                            "activities": [
                                "Launch three applications one by one and log the changes you observe in CPU, memory and the process list",
                                "End a stuck process safely and note how the monitor confirms it stopped",
                            ],
                            "outcome": "The learner can describe and demonstrate the full path from double-click to running process.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Data Encodings Everywhere: Text, Images, Sound and Files",
                    "description": (
                        "Bits only become useful when encodings give them meaning. This chapter tours the encodings "
                        "a professional meets daily: characters in ASCII and Unicode, pixels in images, samples in "
                        "sound, and files as labeled containers of bytes. Learners inspect real files to see "
                        "encodings in the wild."
                    ),
                    "understand": "Learners will understand that every kind of data, from message to photo to song, is a byte pattern that an encoding makes meaningful.",
                    "why": "Encoding mistakes surface constantly in customer data: garbled names, broken exports and files that refuse to open.",
                    "topics": [
                        "ASCII and Unicode text encoding",
                        "Pixels, color channels and image files",
                        "Sound as sampled numbers",
                        "Files as labeled byte containers",
                        "Extensions and what they really tell",
                    ],
                    "terms": [
                        "encoding", "ASCII", "Unicode", "UTF-8", "pixel", "sample rate",
                        "file extension", "file header",
                    ],
                    "examples": [
                        "A name with accents turning into question marks after a bad export",
                        "Zooming into a photo until the pixels become visible squares",
                        "Checking a file's true type after a suspicious rename",
                    ],
                    "demos": [],
                    "applications": [
                        "Diagnosing garbled text in a customer data export",
                        "Explaining why an image looks fine on screen but prints poorly",
                        "Recognizing when a received file is not what its name claims",
                    ],
                    "exercises": [
                        "Predict which characters survive a 7-bit encoding",
                        "Estimate an image's file size from its pixel count",
                        "Rename a file's extension and observe what the system reports",
                    ],
                    "prerequisites": ["Chapter 1: bits and bytes", "Chapter 2: memory and storage"],
                    "outcomes": [
                        "Explain how text becomes bytes and back",
                        "Describe pixels, color channels and sampling in plain language",
                        "Treat files as labeled byte containers",
                        "Diagnose simple encoding and file-type problems",
                    ],
                    "lessons": [
                        {
                            "title": "Text as Bytes: From ASCII to Unicode",
                            "description": (
                                "Letters on screen are numbers in memory, assigned by encoding standards. The lesson "
                                "covers the 128 characters of ASCII, Unicode's global catalog, and why UTF-8 won as "
                                "the default text encoding of the web."
                            ),
                            "concepts": ["Character encoding", "ASCII's 7-bit catalog", "Unicode and UTF-8"],
                            "topics": [
                                "How a keyboard press becomes a number and back again",
                                "ASCII: English letters, digits and control characters in 7 bits",
                                "Unicode: one catalog for every writing system",
                                "UTF-8: the variable-length encoding the web standardized on",
                            ],
                            "objectives": [
                                "Explain what a character encoding maps",
                                "Describe why Unicode exists beyond ASCII",
                                "Diagnose garbled text as an encoding mismatch",
                            ],
                            "terms": ["character encoding", "ASCII", "Unicode", "UTF-8", "glyph"],
                            "examples": [
                                "The word Hello written out as ASCII numbers",
                                "An accented customer name displayed as symbols after the wrong encoding is applied",
                            ],
                            "demos": [],
                            "activities": [
                                "Open a character map or emoji picker, record the numeric code point of five characters, and predict which survive 7-bit ASCII",
                            ],
                            "outcome": "The learner can explain how text is stored as numbers and why encoding mismatches garble it.",
                            "hours": 1,
                        },
                        {
                            "title": "Pixels and Color Channels: How Images Become Bytes",
                            "description": (
                                "Digital images are grids of pixels, and each pixel stores numbers for its color "
                                "channels. Learners connect resolution, color depth and compression to the file sizes "
                                "they see in everyday photos."
                            ),
                            "concepts": ["Pixels as color samples", "RGB color channels", "Resolution and file size"],
                            "topics": [
                                "Pixels as a grid of color samples",
                                "Red, green and blue channel values per pixel",
                                "Resolution: width by height and total pixel count",
                                "Why compression shrinks photos without removing pixels",
                            ],
                            "objectives": [
                                "Explain what a single pixel stores",
                                "Estimate how many bytes an uncompressed image needs",
                                "Relate resolution choices to file size and clarity",
                            ],
                            "terms": ["pixel", "resolution", "color channel", "RGB", "compression"],
                            "examples": [
                                "Zooming into a screenshot until the pixel grid appears",
                                "The same phone photo captured at two resolution settings",
                            ],
                            "demos": [],
                            "activities": [
                                "Compute the pixel count of your screen resolution and estimate the raw size of an uncompressed screenshot",
                            ],
                            "outcome": "The learner can explain image file sizes in terms of pixels and channels.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Sound as Sampled Numbers",
                            "description": (
                                "Audio enters the computer as thousands of air-pressure measurements every second. "
                                "The lesson explains sample rate and bit depth with the intuition of a flipbook for "
                                "sound, and why call quality differs from music quality."
                            ),
                            "concepts": ["Sampling a waveform", "Sample rate and bit depth", "Quality versus file size"],
                            "topics": [
                                "Sound as a wave and sampling as measuring it",
                                "Sample rates: phone calls versus music",
                                "Bit depth and background hiss",
                                "Why higher quality costs more bytes per second",
                            ],
                            "objectives": [
                                "Explain sampling in one sentence",
                                "Compare sample rates for calls and music",
                                "Estimate an audio file's size from its quality settings",
                            ],
                            "terms": ["sample rate", "hertz", "bit depth", "waveform", "bitrate"],
                            "examples": [
                                "A phone call versus a music track at very different sample rates",
                                "A one-minute voice memo's size at two quality levels",
                            ],
                            "demos": [],
                            "activities": [
                                "Record a ten-second voice memo at two quality settings and compare the resulting file sizes",
                            ],
                            "outcome": "The learner can describe how sound becomes numbers and what quality settings trade away.",
                            "hours": 1,
                        },
                        {
                            "title": "Files as Labeled Byte Containers",
                            "description": (
                                "A file is a run of bytes plus a label: the name, the extension and a header that "
                                "states the real format. Learners inspect files, predict content from headers and "
                                "extensions, and see why renaming does not convert anything."
                            ),
                            "concepts": ["Files as byte containers", "Extensions as labels", "Headers as identity cards"],
                            "topics": [
                                "What a file really is: named bytes on storage",
                                "Extensions as conventions the system and apps rely on",
                                "File headers: signature bytes that reveal the true format",
                                "Why changing an extension does not change the content",
                            ],
                            "objectives": [
                                "Explain what a file extension does and does not tell",
                                "Inspect a file's header to confirm its type",
                                "Advise a user who renamed a file into brokenness",
                            ],
                            "terms": ["file extension", "file header", "magic number", "file format", "container"],
                            "examples": [
                                "A photo renamed to a text extension that still opens correctly in the right app",
                                "A document whose first bytes identify it to every viewer",
                            ],
                            "demos": [],
                            "activities": [
                                "Rename the extensions of three files, record how the system reacts, then restore them",
                                "Open a small image and a small text file in a hex or file-inspector app and compare their first bytes",
                            ],
                            "outcome": "The learner can treat files as labeled byte containers and verify what a file truly is.",
                            "hours": 1,
                        },
                    ],
                },
            ],
        },
        {
            "title": "Operating Systems and Everyday System Concepts",
            "description": (
                "Sitting between hardware and everything else, the operating system decides which programs run, "
                "where files live and what each user may touch. This module builds the OS mental model that "
                "professional work assumes: processes and programs, filesystems and paths, users and permissions, "
                "and the care and feeding of installed software. Learners explore all of it on their own machines "
                "using graphical tools."
            ),
            "purpose": "Replace vague notions of the operating system as just the screen with an accurate model of it as the manager of programs, files and users.",
            "concepts": [
                "The OS as resource manager",
                "Processes versus programs",
                "Kernel versus applications",
                "Windows, macOS and Linux compared",
                "Filesystem trees and paths",
                "Users, groups and permissions",
                "Software installation, updates and drivers",
                "System health and a troubleshooting method",
            ],
            "why": "Almost every FDE deployment happens on a customer machine whose operating system the engineer must reason about without being its administrator.",
            "prerequisites": [
                "Module 1: hardware roles and binary basics",
                "Everyday experience installing and opening applications",
            ],
            "objectives": [
                "Explain what an operating system manages and why it exists",
                "Distinguish programs, processes, kernels and applications",
                "Navigate a filesystem with absolute and relative paths",
                "Reason about users, rights and permission problems",
                "Describe how software is installed, updated and repaired",
                "Apply a repeatable troubleshooting method to system symptoms",
            ],
            "activities": [
                "Process explorer clinic: map every running process to its program",
                "Path navigation drill: create a folder tree and reference files both ways",
                "Permission inspection lab: read a file's access rules and predict outcomes",
                "Install, update and uninstall one application cleanly, documenting each step",
            ],
            "competencies": [
                "Can explain the operating system's job in customer-friendly terms",
                "Can compare Windows, macOS and Linux on everyday criteria",
                "Can read and write paths for any location in a tree",
                "Can diagnose permission and installation problems methodically",
                "Can keep a machine healthy and describe the steps taken",
            ],
            "chapters": [
                {
                    "title": "What an Operating System Does and Why It Matters",
                    "description": (
                        "This chapter defines the operating system as the manager that shares CPU time, memory and "
                        "devices among competing programs. Learners separate the kernel from applications, see why "
                        "processes are programs in motion, and finish with a three-way comparison of Windows, macOS "
                        "and Linux that explains why servers run Linux."
                    ),
                    "understand": "Learners will understand the operating system as the layer that decides what runs, what sees what, and how every app reaches the hardware.",
                    "why": "Deployment targets, security reviews and customer IT constraints are all framed in operating system terms from the first call.",
                    "topics": [
                        "The OS as resource manager",
                        "Programs versus processes",
                        "Kernel versus applications",
                        "Windows, macOS and Linux compared",
                        "Why servers and data centers run Linux",
                    ],
                    "terms": [
                        "operating system", "kernel", "process", "application", "user space", "distribution",
                    ],
                    "examples": [
                        "Many processes sharing one CPU through rapid switching",
                        "The same laptop booting a Linux live session from a USB stick",
                        "A customer IT policy that only allows approved operating systems",
                    ],
                    "demos": [],
                    "applications": [
                        "Anticiping which customer IT environments block which installs",
                        "Explaining why a demo runs on a server while the customer watches from a laptop",
                    ],
                    "exercises": [
                        "List five resources the OS manages and name who competes for each",
                        "Classify ten entries in a process list as OS, background service or user app",
                        "Write a three-row comparison of Windows, macOS and Linux for a buyer",
                    ],
                    "prerequisites": ["Module 1: how hardware executes programs"],
                    "outcomes": [
                        "Explain the OS as a resource manager",
                        "Distinguish programs, processes, kernels and applications",
                        "Compare the three major desktop operating systems",
                        "Explain why Linux dominates servers",
                    ],
                    "lessons": [
                        {
                            "title": "The Operating System as Resource Manager",
                            "description": (
                                "One machine, many programs: something must decide who gets CPU time, memory and "
                                "device access next. This lesson defines that referee role and shows what breaks "
                                "when it is missing."
                            ),
                            "concepts": ["Resource sharing", "Scheduling", "Isolation between programs"],
                            "topics": [
                                "The sharing problem: CPU, memory, devices and network",
                                "Scheduling: rapid switching that looks simultaneous",
                                "Isolation: why one crashing app does not take the machine down",
                                "What safe mode and recovery environments reveal about the OS",
                            ],
                            "objectives": [
                                "List the resources an operating system manages",
                                "Explain how one CPU appears to run many programs at once",
                                "Describe what isolation protects users from",
                            ],
                            "terms": ["resource manager", "scheduler", "multitasking", "crash"],
                            "examples": [
                                "A receptionist juggling callers in order of urgency",
                                "Music playing while a document prints and a download finishes",
                            ],
                            "demos": [],
                            "activities": [
                                "Watch the process count in a system monitor and identify which entries belong to the OS itself",
                            ],
                            "outcome": "The learner can explain the operating system's manager role in one clear minute.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Programs, Processes and the Difference Between Them",
                            "description": (
                                "A program sits still on disk; a process is that program brought to life with memory "
                                "and a slice of CPU. This distinction unlocks process lists, force-quit decisions and "
                                "the vocabulary of system monitors."
                            ),
                            "concepts": ["A program as stored instructions", "A process as a running instance", "One program, many processes"],
                            "topics": [
                                "Program on disk versus process in memory",
                                "One program spawning many processes, as browsers do per tab",
                                "Process IDs and why monitors list them",
                                "Ending processes: force quit and its consequences",
                            ],
                            "objectives": [
                                "Distinguish a program from a process in one sentence",
                                "Explain why one application can appear as several processes",
                                "Decide when ending a process is safe",
                            ],
                            "terms": ["program", "process", "process ID (PID)", "force quit"],
                            "examples": [
                                "A browser spawning a process per tab and extension",
                                "Force-quitting a frozen video call app to regain control",
                            ],
                            "demos": [],
                            "activities": [
                                "Map five processes in your system monitor back to the programs that launched them",
                            ],
                            "outcome": "The learner can use process vocabulary precisely when describing system behavior.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Kernel Versus Applications: Who May Touch What",
                            "description": (
                                "Operating systems split the world into a privileged kernel and ordinary "
                                "applications, a fence that keeps careless or malicious software away from the "
                                "hardware. Learners see where drivers, system settings and user apps sit relative "
                                "to that line."
                            ),
                            "concepts": ["The kernel as privileged core", "User space applications", "Drivers as kernel-side translators"],
                            "topics": [
                                "The kernel: the trusted, privileged core of the OS",
                                "Applications in user space asking politely for services",
                                "System calls as the reception desk between the two worlds",
                                "Where drivers and system updates fit in the picture",
                            ],
                            "objectives": [
                                "Explain the kernel versus applications split",
                                "Describe how an application requests something from the system",
                                "Place drivers correctly in the stack",
                            ],
                            "terms": ["kernel", "user space", "system call", "driver", "privilege"],
                            "examples": [
                                "An app asking the OS to save a file rather than writing the disk itself",
                                "A printer driver translating application output into device commands",
                            ],
                            "demos": [],
                            "activities": [
                                "Sketch the kernel boundary and place five everyday software items on the correct side of it",
                            ],
                            "outcome": "The learner can draw the privileged-kernel boundary and place software relative to it.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Windows, macOS and Linux Compared - and Why Servers Run Linux",
                            "description": (
                                "Three desktop families dominate professional computing, and one of them quietly "
                                "runs most of the internet's servers. Learners compare the trio on cost, software "
                                "availability, usability and update style, then try Ubuntu Linux from a live "
                                "session without installing anything."
                            ),
                            "concepts": ["OS families and their philosophies", "Desktop versus server contexts", "Linux distributions"],
                            "topics": [
                                "Windows: licensing, broad hardware and software support",
                                "macOS: tight Apple hardware integration and a design heritage",
                                "Linux: open source, distributions and ecosystems",
                                "Why data centers favor Linux: cost, stability and remote management",
                                "A first look at Ubuntu from a live USB session",
                            ],
                            "objectives": [
                                "Compare the three operating system families on practical criteria",
                                "Explain why Linux dominates server rooms",
                                "Explore Ubuntu from a live session and identify familiar concepts",
                                "Recognize an OS choice as a customer constraint",
                            ],
                            "terms": ["open source", "distribution", "Ubuntu", "live session", "server"],
                            "examples": [
                                "A startup running its product on Linux servers while staff use a mix of MacBooks and Windows laptops",
                                "One Linux distribution powering both a budget laptop and a data center rack",
                            ],
                            "demos": [],
                            "activities": [
                                "Boot Ubuntu from a live USB or virtual session, explore its file manager and settings, and record three similarities and three differences against your own OS",
                            ],
                            "outcome": "The learner can compare the major operating systems and explain Linux's server dominance to a customer.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Files, Folders and Filesystem Concepts",
                    "description": (
                        "The filesystem is the tree that organizes every byte on a machine, and path notation is "
                        "how professionals point to any spot in it. This chapter covers tree structure, absolute "
                        "and relative paths, extensions and hidden files, and the folder discipline and archive "
                        "habits of working engineers."
                    ),
                    "understand": "Learners will understand the filesystem as one tree with one root, paths as addresses inside it, and naming conventions as fragile but important agreements.",
                    "why": "Configuring tools, following setup instructions and reading error messages all require fluent path and folder literacy.",
                    "topics": [
                        "The filesystem as a tree",
                        "Absolute and relative paths",
                        "Windows and Unix path notation differences",
                        "Extensions, hidden files and file types",
                        "Folder organization habits",
                        "Zip files and archives",
                    ],
                    "terms": [
                        "root", "directory", "absolute path", "relative path", "path separator",
                        "hidden file", "archive", "zip",
                    ],
                    "examples": [
                        "Decoding a long path found in a software setup guide",
                        "A Downloads folder with 4,000 files contrasted with a deliberate project structure",
                        "Sending a folder of photos as one zip archive",
                    ],
                    "demos": [],
                    "applications": [
                        "Following installation instructions that reference paths",
                        "Structuring project folders a whole team can navigate",
                        "Exchanging archives with size and compatibility in mind",
                    ],
                    "exercises": [
                        "Write the absolute path for five given locations in both Windows and Unix style",
                        "Convert between absolute and relative paths from a chosen working folder",
                        "Design and defend a folder structure for a simulated project",
                    ],
                    "prerequisites": ["Chapter 4: the OS as manager of programs and files"],
                    "outcomes": [
                        "Explain the filesystem tree and its root",
                        "Read and write absolute and relative paths",
                        "Manage extensions and hidden files deliberately",
                        "Package and extract archives",
                        "Organize folders for professional work",
                    ],
                    "lessons": [
                        {
                            "title": "The Filesystem as a Tree: Roots, Branches and Leaves",
                            "description": (
                                "Every drive surfaces as one tree growing from a root, with folders as branches and "
                                "files as leaves. The lesson builds that picture on Windows and macOS and clears up "
                                "the drive-letter-versus-root difference between them."
                            ),
                            "concepts": ["The tree structure of folders", "The root as the top of the tree", "Drives and mount points"],
                            "topics": [
                                "Folders inside folders: the tree mental model",
                                "The root: the C style on Windows versus the slash on macOS and Linux",
                                "Drives, volumes and where they attach to the tree",
                                "Navigating the same tree in a file manager on each OS",
                            ],
                            "objectives": [
                                "Draw the filesystem of a machine as a tree",
                                "Explain the root concept across operating systems",
                                "Locate any folder as a branch of the tree",
                            ],
                            "terms": ["filesystem", "root", "directory", "volume", "mount"],
                            "examples": [
                                "Sketching a laptop's folder tree from its file manager",
                                "Finding where a USB drive attaches to the tree",
                            ],
                            "demos": [],
                            "activities": [
                                "Draw your machine's top two folder levels from memory, then verify against the file manager",
                            ],
                            "outcome": "The learner can model any machine's storage as a single tree and locate positions within it.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Absolute and Relative Paths: Addresses for Files",
                            "description": (
                                "Paths are the addresses software uses to find files, written either from the root "
                                "or from wherever you currently stand. Learners translate between the two forms and "
                                "meet the dot and dot-dot shorthand that every tool assumes."
                            ),
                            "concepts": ["Absolute paths from the root", "Relative paths from the current folder", "Dot and dot-dot navigation"],
                            "topics": [
                                "Absolute paths: full addresses from the root down",
                                "Relative paths: directions from your current folder",
                                "The single dot as here and the double dot as up one level",
                                "Path separators: backslash on Windows, slash elsewhere",
                                "Reading paths aloud in error messages and setup guides",
                            ],
                            "objectives": [
                                "Write an absolute path for a stated location",
                                "Write a relative path between two given folders",
                                "Explain what a path in an error message points to",
                            ],
                            "terms": ["absolute path", "relative path", "current directory", "parent directory", "path separator"],
                            "examples": [
                                "A setup guide asking you to open a specific folder, decoded two ways",
                                "Two ways to describe reaching the same photo from different starting folders",
                            ],
                            "demos": [],
                            "activities": [
                                "Path drill: given a starting folder and a target, write both path forms and check each one in a file manager",
                            ],
                            "outcome": "The learner can read, write and convert paths without hesitation.",
                            "hours": 1,
                        },
                        {
                            "title": "Extensions, Hidden Files and What Types Files Really Are",
                            "description": (
                                "File names carry extension labels the system uses to pick an app, and beneath them "
                                "hide configuration files that software relies on. The lesson covers both, plus the "
                                "dangers of extensions that lie about their content."
                            ),
                            "concepts": ["Extensions as type labels", "Hidden and configuration files", "Extension trustworthiness"],
                            "topics": [
                                "What the extension triggers: app associations and icons",
                                "Hidden files: settings files that start with a dot or carry a flag",
                                "Showing hidden files safely and what to leave alone",
                                "When extensions mislead: mismatches and disguised files",
                            ],
                            "objectives": [
                                "Explain what an extension does and does not guarantee",
                                "Reveal and identify hidden configuration files",
                                "Assess a suspicious file's claimed type critically",
                            ],
                            "terms": ["file extension", "file association", "hidden file", "configuration file"],
                            "examples": [
                                "A settings file named with a leading dot inside an application folder",
                                "A received file whose extension does not match its content",
                            ],
                            "demos": [],
                            "activities": [
                                "Turn on show-hidden-files, list what appears, and identify one settings file per installed application you find",
                            ],
                            "outcome": "The learner can manage extensions and hidden files with awareness of what they really signal.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Organizing Folders Like an Engineer - Plus Zip Archives",
                            "description": (
                                "Working engineers keep predictable folder structures so others can find things "
                                "months later, and they compress folders into archives for transport. Learners "
                                "design a project structure and practice zipping and extracting reliably."
                            ),
                            "concepts": ["Naming and folder conventions", "Predictable project structures", "Archives for transport"],
                            "topics": [
                                "Folder conventions: dates, project names and version words",
                                "Why one giant folder and deep chaotic trees both fail",
                                "Zip archives: packaging a whole tree into one file",
                                "Extracting safely and avoiding double-nested folders",
                                "Compressed sizes and what archives do not fix",
                            ],
                            "objectives": [
                                "Design a folder structure a team can navigate",
                                "Apply naming conventions consistently",
                                "Create and extract a zip archive",
                                "Choose when an archive is the right delivery format",
                            ],
                            "terms": ["archive", "zip", "compression", "extraction", "naming convention"],
                            "examples": [
                                "A Downloads folder reorganized into a dated project structure",
                                "Sending forty photos as one archive instead of forty attachments",
                            ],
                            "demos": [],
                            "activities": [
                                "Reorganize a messy folder tree using a stated convention and document the rules you applied",
                                "Zip the result, extract it to a new location and confirm every file survived",
                            ],
                            "outcome": "The learner can organize, package and deliver folder structures professionally.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Users, Permissions, Software Installation and System Health",
                    "description": (
                        "Machines shared by people need locks, and machines running customer software need "
                        "disciplined installation habits. This chapter covers user accounts and administrator "
                        "rights, permissions as locks on doors, the three ways software gets installed, and the "
                        "update, driver and troubleshooting practices that keep systems healthy."
                    ),
                    "understand": "Learners will understand why access requests, installation failures and permission errors happen, and how to resolve or escalate them methodically.",
                    "why": "Permission denials and installation problems are daily blockers in customer environments, and an FDE is expected to diagnose them calmly.",
                    "topics": [
                        "User accounts and administrator rights",
                        "Permissions as locks on doors",
                        "Installers, app stores and package managers",
                        "Updates, drivers and system health",
                        "A repeatable troubleshooting method",
                    ],
                    "terms": [
                        "user account", "administrator", "permission", "read, write, execute",
                        "installer", "package manager", "driver", "update",
                    ],
                    "examples": [
                        "A laptop where everyday work runs as a standard user, not admin",
                        "A team folder where one member can only read",
                        "An install that fails until an administrator approves it",
                    ],
                    "demos": [],
                    "applications": [
                        "Running customer demos on locked-down machines",
                        "Guiding a user through granting the right access",
                        "Choosing a safe installation route for a customer site",
                    ],
                    "exercises": [
                        "Classify five everyday actions by the permission they require",
                        "Document the exact steps and prompts of one clean install and uninstall",
                        "Apply the troubleshooting method to a simulated slow machine and record each hypothesis",
                    ],
                    "prerequisites": ["Chapter 4: operating system roles", "Chapter 5: files and filesystems"],
                    "outcomes": [
                        "Explain users, groups and administrator rights",
                        "Read a permission setting and predict what it allows",
                        "Describe the main software installation routes",
                        "Keep systems updated and healthy",
                        "Apply a structured troubleshooting method",
                    ],
                    "lessons": [
                        {
                            "title": "User Accounts and Administrator Rights",
                            "description": (
                                "Every sign-in is a separate identity the system can treat differently, with "
                                "administrator accounts holding skeleton keys. Learners see why daily work should "
                                "not run as admin and what elevation prompts really ask."
                            ),
                            "concepts": ["Accounts as identities", "Standard versus administrator roles", "Elevation prompts"],
                            "topics": [
                                "User accounts: separate identities, separate rules",
                                "Standard user versus administrator rights",
                                "Elevation prompts: what they protect against",
                                "Why professionals run standard accounts for daily work",
                            ],
                            "objectives": [
                                "Explain the difference between standard and administrator accounts",
                                "Describe what an elevation prompt is checking",
                                "Justify running as a standard user at work",
                            ],
                            "terms": ["user account", "administrator", "standard user", "elevation", "User Account Control"],
                            "examples": [
                                "An office where staff use standard accounts and IT holds admin credentials",
                                "A software install that pauses for administrator approval",
                            ],
                            "demos": [],
                            "activities": [
                                "Check which account type you use daily and recall the last three elevation prompts you saw",
                            ],
                            "outcome": "The learner can explain account types and why administrator rights are guarded.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Permissions as Locks on Doors",
                            "description": (
                                "Permissions attach to files and folders, stating exactly who may read, write or "
                                "execute. The lesson maps that lock system onto real situations such as shared "
                                "team folders and blocked edits."
                            ),
                            "concepts": ["Read, write and execute permissions", "Owners, groups and everyone else", "Inheritance from parent folders"],
                            "topics": [
                                "The three basic permissions and what each allows",
                                "Owners, groups and others: the three audiences of a lock",
                                "Inheritance: how folder permissions flow downward",
                                "Reading a properties dialog and predicting the outcome",
                            ],
                            "objectives": [
                                "Explain read, write and execute in everyday terms",
                                "Predict whether a stated user can perform a stated action",
                                "Inspect and adjust a permission setting on your machine",
                            ],
                            "terms": ["permission", "read", "write", "execute", "owner and group"],
                            "examples": [
                                "A shared marketing folder where one contractor can view but not edit",
                                "A settings file only an administrator may change",
                            ],
                            "demos": [],
                            "activities": [
                                "Inspect permissions on three folders you use and write one rule per folder for who can do what",
                            ],
                            "outcome": "The learner can read permission settings and reason about access outcomes.",
                            "hours": 1,
                        },
                        {
                            "title": "How Software Gets Installed: Installers, App Stores and Package Managers",
                            "description": (
                                "Software arrives three ways on modern machines: downloaded installers, curated "
                                "app stores and, on Linux, package managers that pull from central catalogs. "
                                "Learners walk one installation through each route and compare trust, updates and "
                                "cleanliness."
                            ),
                            "concepts": ["Installer-based installation", "App store installation", "Package managers as catalogs", "Uninstallation and leftovers"],
                            "topics": [
                                "Installers: setup wizards and what they place where",
                                "App stores: curated installs with automatic updates",
                                "Package managers: Linux catalogs that install, update and remove in one motion",
                                "What uninstalling really removes and what lingers",
                                "Choosing a route based on trust and update needs",
                            ],
                            "objectives": [
                                "Install software through each of the three routes",
                                "Compare the routes on trust, updates and removal",
                                "Explain what package managers automate",
                                "Uninstall cleanly and check for leftovers",
                            ],
                            "terms": ["installer", "app store", "package manager", "package", "uninstall"],
                            "examples": [
                                "The same utility installed once from an app store and once from the vendor's installer",
                                "A Linux system updating every installed program with a single action",
                            ],
                            "demos": [],
                            "activities": [
                                "Install one small application through your OS store and one from an installer, then uninstall both and document the differences",
                            ],
                            "outcome": "The learner can choose and perform the right installation route and reverse it cleanly.",
                            "hours": 1,
                        },
                        {
                            "title": "Updates, Drivers, Task Manager and a Troubleshooting Method",
                            "description": (
                                "Healthy machines get their updates, keep drivers current and get diagnosed "
                                "methodically rather than randomly. Learners build a five-step troubleshooting loop "
                                "and practice it on real symptoms using Task Manager or a system monitor."
                            ),
                            "concepts": ["Updates and patch cycles", "Drivers as device translators", "Structured troubleshooting", "Reading system health indicators"],
                            "topics": [
                                "Why updates matter: security holes and bug fixes",
                                "Drivers: keeping devices speaking a current language",
                                "A five-step method: observe, isolate, hypothesize, test, verify",
                                "Using Task Manager or Activity Monitor to find what ails a machine",
                                "Knowing when to stop and escalate to IT",
                            ],
                            "objectives": [
                                "Explain why updates cannot be postponed forever",
                                "Describe what a driver does and what a bad one causes",
                                "Apply a five-step troubleshooting method to a real symptom",
                                "Decide when to escalate a problem",
                            ],
                            "terms": ["update", "driver", "troubleshooting", "escalation", "Task Manager"],
                            "examples": [
                                "A mouse that stopped working until a driver update",
                                "A slow laptop traced to a runaway background process in Task Manager",
                            ],
                            "demos": [],
                            "activities": [
                                "Apply the five-step method to one real annoyance on your machine and document each step",
                                "Run a health check: update status, disk space and the top three resource consumers",
                            ],
                            "outcome": "The learner can diagnose everyday system problems methodically and document the process.",
                            "hours": 1,
                        },
                    ],
                },
            ],
        },
        {
            "title": "The Internet and the Web: How Data Moves",
            "description": (
                "The final module follows data off the machine and across the world. Learners build the network "
                "picture piece by piece: devices with addresses, packets crossing shared links, clients asking "
                "servers for pages, DNS turning names into addresses, and the browser turning an HTTP response "
                "into a rendered page. The module ends with the everyday services that make up a company's "
                "internet footprint and the course project."
            ),
            "purpose": "Complete the journey from bits to the browser so learners can narrate every step of a web request in plain language.",
            "concepts": [
                "Networks from LAN to internet",
                "IP addresses and devices",
                "Clients and servers",
                "Packets, bandwidth and latency",
                "The web versus the internet",
                "URL anatomy, DNS and HTTP",
                "Browser rendering steps",
                "Everyday internet services and a company's footprint",
            ],
            "why": "Every FDE product is delivered through a browser over the internet; learners must explain that pipeline to customers whose business runs on it.",
            "prerequisites": [
                "Module 1: data as bytes",
                "Module 2: programs, processes and system basics",
            ],
            "objectives": [
                "Explain how data moves across networks in packets",
                "Distinguish the internet from the web and a client from a server",
                "Dissect a URL and follow DNS and HTTP through a page load",
                "Describe each step of browser rendering from response to painted page",
                "Map the everyday internet services a company relies on",
            ],
            "activities": [
                "URL dissection workshop: decode ten real addresses part by part",
                "DNS lookup lab: resolve domain names with browser-based tools",
                "Page-load observation: watch requests in view-only browser developer tools",
                "Company footprint mapping: diagram the services one business touches daily",
            ],
            "competencies": [
                "Can explain how a message crosses the internet in packets",
                "Can read a URL and predict what each part controls",
                "Can narrate the DNS and HTTP steps of a real page load",
                "Can distinguish the internet from the web in customer conversation",
                "Can map an organization's online services and explain their roles",
            ],
            "chapters": [
                {
                    "title": "Networks and How Data Travels",
                    "description": (
                        "Before the web can make sense, the plumbing must. This chapter covers what a network is "
                        "from a home LAN to the internet, how every device gets an IP address, the client-server "
                        "relationship behind every interaction, and how data travels in packets within the limits "
                        "of bandwidth and latency."
                    ),
                    "understand": "Learners will understand the internet as a network of networks carrying labeled packets, with every interaction a conversation between a client and a server.",
                    "why": "Connectivity questions are the first triage step of many support calls: our network, their network or the internet in between.",
                    "topics": [
                        "What a network is: LAN, Wi-Fi and the internet",
                        "IP addresses and devices",
                        "Clients and servers",
                        "Packets, routers and reliable delivery",
                        "Bandwidth and latency intuition",
                    ],
                    "terms": [
                        "network", "LAN", "IP address", "router", "client", "server", "packet",
                        "bandwidth and latency",
                    ],
                    "examples": [
                        "A laptop, phone and printer sharing one home network",
                        "A video call surviving brief packet loss by re-requesting pieces",
                        "A site loading slowly while a large download finishes in the background",
                    ],
                    "demos": [],
                    "applications": [
                        "Diagnosing whether a problem is local or remote",
                        "Setting customer expectations on connection speed for a demo",
                    ],
                    "exercises": [
                        "Label a home network diagram with devices, addresses and roles",
                        "Classify ten everyday interactions as client or server actions",
                        "Explain in three sentences why a fast connection can still feel laggy",
                    ],
                    "prerequisites": ["Module 1: data as bits and bytes"],
                    "outcomes": [
                        "Explain what a network is and how networks interconnect",
                        "Describe IP addresses and what they identify",
                        "Distinguish clients from servers",
                        "Explain packet-based delivery, bandwidth and latency",
                    ],
                    "lessons": [
                        {
                            "title": "What a Network Is: From Your Wi-Fi to the Internet",
                            "description": (
                                "Networks simply connect devices so they can exchange data, from two laptops on "
                                "one router to the global internet. The lesson builds that ladder from a personal "
                                "LAN to planetary scale."
                            ),
                            "concepts": ["Local area networks", "The internet as a network of networks", "Wired and wireless links"],
                            "topics": [
                                "A LAN: devices sharing one router at home or in an office",
                                "Wi-Fi versus wired connections and their trade-offs",
                                "Internet service providers connecting LANs to the wider world",
                                "The internet: networks of networks agreeing on shared rules",
                            ],
                            "objectives": [
                                "Define a network in one sentence",
                                "Place a LAN, an ISP and the internet correctly in one diagram",
                                "Compare wired and wireless links for reliability",
                            ],
                            "terms": ["network", "LAN", "router", "ISP", "Wi-Fi"],
                            "examples": [
                                "A home network with a laptop, phone, TV and printer",
                                "An office network where every desk jack leads to one switch room",
                            ],
                            "demos": [],
                            "activities": [
                                "Sketch your own home or office network, including every connected device and where it meets the internet",
                            ],
                            "outcome": "The learner can diagram a real network and explain where the internet begins.",
                            "hours": 0.75,
                        },
                        {
                            "title": "IP Addresses: How Devices Find Each Other",
                            "description": (
                                "Every device on a network carries a numeric address that lets others send data to "
                                "it, much like a postal address for mail. Learners read IPv4 and IPv6 addresses and "
                                "see how routers move data between them."
                            ),
                            "concepts": ["IPv4 and IPv6 addresses", "Public versus private addresses", "Routers forwarding between addresses"],
                            "topics": [
                                "IPv4: four dotted numbers and why they ran out",
                                "IPv6: the roomier successor mixing letters and numbers",
                                "Private addresses inside a LAN versus public addresses on the internet",
                                "How routers read destination addresses to forward data",
                            ],
                            "objectives": [
                                "Recognize and read IPv4 and IPv6 addresses",
                                "Distinguish a private from a public address",
                                "Explain how a router uses addresses to forward data",
                            ],
                            "terms": ["IP address", "IPv4", "IPv6", "private address", "public address"],
                            "examples": [
                                "Finding your laptop's local address in network settings",
                                "A whole office sharing one public address while using many private ones",
                            ],
                            "demos": [],
                            "activities": [
                                "Locate your device's IP address in its network settings, note whether it is private or public, and place it on your network sketch",
                            ],
                            "outcome": "The learner can find, read and classify IP addresses on real devices.",
                            "hours": 1,
                        },
                        {
                            "title": "Clients and Servers: Who Asks, Who Answers",
                            "description": (
                                "Nearly every internet interaction pairs a requesting client with an answering "
                                "server, and the same machine can play both roles. The lesson fixes that vocabulary "
                                "with everyday examples from browsing to app updates."
                            ),
                            "concepts": ["The client role: requesting", "The server role: answering", "Machines that play both roles"],
                            "topics": [
                                "Client: the program that asks, such as a browser or an app",
                                "Server: the always-on machine and program that answers",
                                "One machine as both: a laptop serving files while browsing",
                                "Why the distinction describes roles, not hardware quality",
                            ],
                            "objectives": [
                                "Classify programs as clients or servers",
                                "Explain that client and server are roles, not machine types",
                                "Describe one interaction from both sides",
                            ],
                            "terms": ["client", "server", "request", "response"],
                            "examples": [
                                "A phone app acting as a client to a notification server",
                                "A shared office printer answering requests from every laptop",
                            ],
                            "demos": [],
                            "activities": [
                                "List ten apps on your phone and name the server each one talks to",
                            ],
                            "outcome": "The learner can identify client and server roles in any described interaction.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Packets, Bandwidth and Latency: How Data Actually Travels",
                            "description": (
                                "Data does not travel as one continuous stream; it is split into labeled packets "
                                "that may take different routes and reassemble at the end. The lesson builds "
                                "bandwidth and latency intuition for explaining fast-but-laggy connections."
                            ),
                            "concepts": ["Packet switching", "Bandwidth as capacity", "Latency as delay"],
                            "topics": [
                                "Splitting data into numbered, addressed packets",
                                "Routers passing packets along possibly different routes",
                                "Reassembly into the original message at the destination",
                                "Bandwidth: how much fits per second",
                                "Latency: how long each round trip takes",
                                "Why video calls suffer from latency even on wide bandwidth",
                            ],
                            "objectives": [
                                "Explain packet switching in plain language",
                                "Distinguish bandwidth from latency",
                                "Predict which activities suffer from which limit",
                                "Reassure a customer about what a speed test does and does not measure",
                            ],
                            "terms": ["packet", "packet switching", "bandwidth", "latency", "round trip"],
                            "examples": [
                                "Sending a book as numbered postcards through different mail trucks",
                                "A fast connection that still lags on a call to another continent",
                            ],
                            "demos": [],
                            "activities": [
                                "Run a browser-based speed test and interpret the download, upload and latency numbers in your own words",
                            ],
                            "outcome": "The learner can explain packet travel and interpret bandwidth and latency numbers.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "The Web: Browsers, URLs and HTTP",
                    "description": (
                        "This chapter separates the web from the internet that carries it, then follows a page "
                        "request through its parts: the URL stating what is wanted, DNS resolving the name, HTTP "
                        "carrying the request and response, and the browser rendering the result. Learners observe "
                        "real traffic in view-only browser developer tools."
                    ),
                    "understand": "Learners will understand the web as one service running over the internet and the full request journey from a typed URL to a painted page.",
                    "why": "The URL-to-rendered-page journey is the pipeline FDE products ride, and narrating it is the course's core deliverable.",
                    "topics": [
                        "The web versus the internet",
                        "URL anatomy and domain names",
                        "DNS as the internet's phonebook",
                        "HTTP requests and responses",
                        "Status codes and what they tell",
                        "Browser rendering step by step",
                    ],
                    "terms": [
                        "World Wide Web", "URL", "domain name", "DNS", "HTTP", "status code",
                        "HTML", "rendering",
                    ],
                    "examples": [
                        "Decoding a long marketing link into its parts",
                        "A 404 and a 500 error explained to a stakeholder",
                        "Watching a page's requests appear in the Network panel",
                    ],
                    "demos": [],
                    "applications": [
                        "Reading error codes during a customer demo",
                        "Explaining why a page loads slowly: name lookup, requests or rendering",
                    ],
                    "exercises": [
                        "Dissect five real URLs into scheme, domain, path and parameters",
                        "Match six status codes to their plain-language meanings",
                        "Record one page load in developer tools and annotate its steps",
                    ],
                    "prerequisites": ["Chapter 7: networks, addresses, clients and servers"],
                    "outcomes": [
                        "Distinguish the web from the internet",
                        "Dissect any URL into its parts",
                        "Explain DNS resolution in plain steps",
                        "Read an HTTP request and response",
                        "Narrate browser rendering from response to paint",
                    ],
                    "lessons": [
                        {
                            "title": "The Web Versus the Internet: Two Different Things",
                            "description": (
                                "People use the terms interchangeably, but the internet is the transport network "
                                "and the web is one set of services that runs on it. Clearing up that confusion "
                                "upgrades everyday conversation about email, apps and sites."
                            ),
                            "concepts": ["The internet as infrastructure", "The web as a service on top", "Other services beside the web"],
                            "topics": [
                                "The internet: the packet-carrying network of networks",
                                "The web: pages, links, browsers and HTTP running on top",
                                "Email, messaging and app traffic as non-web internet services",
                                "Why the distinction matters when diagnosing outages",
                            ],
                            "objectives": [
                                "Define the internet and the web separately",
                                "List three internet services that are not the web",
                                "Explain the layered relationship to a customer",
                            ],
                            "terms": ["internet", "World Wide Web", "protocol", "service"],
                            "examples": [
                                "Email still working while no browser can load pages",
                                "A smart TV streaming video with no browser involved",
                            ],
                            "demos": [],
                            "activities": [
                                "Sort ten everyday online activities into web and non-web internet services",
                            ],
                            "outcome": "The learner can distinguish the web from the internet in customer conversation.",
                            "hours": 0.75,
                        },
                        {
                            "title": "URL Anatomy: Scheme, Domain, Path and Parameters",
                            "description": (
                                "A URL is a structured address telling the browser which language to speak, which "
                                "server to ask and exactly which resource to request. Learners dissect real URLs and "
                                "predict what changing each part does."
                            ),
                            "concepts": ["URL components", "Scheme and secure connections", "Paths and parameters as request details"],
                            "topics": [
                                "Scheme: http versus https and what the security adds",
                                "Domain and subdomain: which server to ask",
                                "Path: which resource on that server",
                                "Parameters: extra details carried in the query string",
                                "Fragments and why they scroll without reloading",
                            ],
                            "objectives": [
                                "Label every part of a given URL",
                                "Predict the effect of editing the path or parameters",
                                "Rebuild a spoken description into a correct URL",
                            ],
                            "terms": ["URL", "scheme", "domain", "path", "query string"],
                            "examples": [
                                "A shopping search URL with a long query string decoded line by line",
                                "Editing only the path to reach a related help page",
                            ],
                            "demos": [],
                            "activities": [
                                "Dissect five real URLs into their parts, then alter one part of each and observe what changes in the browser",
                            ],
                            "outcome": "The learner can read and construct URLs with full command of every part.",
                            "hours": 1,
                        },
                        {
                            "title": "DNS: The Internet's Phonebook",
                            "description": (
                                "Humans remember names while machines route numbers, and DNS is the system that "
                                "translates between them. The lesson walks a lookup step by step, from the "
                                "browser's cache to the authoritative answer."
                            ),
                            "concepts": ["Name-to-address translation", "The DNS lookup chain", "Caching and propagation"],
                            "topics": [
                                "Why names exist instead of memorized numbers",
                                "The lookup chain: resolvers, name servers and the authoritative answer",
                                "Caching: why changes take time to spread",
                                "DNS problems that masquerade as internet outages",
                                "Browser-based lookup tools for the curious",
                            ],
                            "objectives": [
                                "Explain DNS translation in one sentence",
                                "Walk through the lookup chain in order",
                                "Describe why a DNS change is not instantly visible everywhere",
                                "Use a browser-based DNS lookup tool",
                            ],
                            "terms": ["DNS", "domain name", "resolver", "cache", "propagation"],
                            "examples": [
                                "A customer seeing the old site for a day after a DNS change",
                                "Looking up a company's current address with a web tool",
                            ],
                            "demos": [],
                            "activities": [
                                "Use a browser-based DNS lookup tool to resolve three domains and note their addresses",
                            ],
                            "outcome": "The learner can explain and demonstrate how a domain name becomes an IP address.",
                            "hours": 0.75,
                        },
                        {
                            "title": "HTTP Requests and Responses in Plain Language",
                            "description": (
                                "HTTP is the request-response conversation the web speaks: the browser asks for a "
                                "resource and the server answers with a status and content. Learners read simple "
                                "request and response pairs and translate status codes."
                            ),
                            "concepts": ["Request methods in plain terms", "Status codes as receipts", "The stateless conversation"],
                            "topics": [
                                "A request: method, path and headers",
                                "A response: status code, headers and body",
                                "Common status codes: 200, 301, 404 and 500",
                                "Why refreshing re-asks the question",
                                "Statelessness: the server not remembering you between requests",
                            ],
                            "objectives": [
                                "Read a simple HTTP request and response pair",
                                "Translate the common status codes into plain language",
                                "Explain what stateless means for web apps",
                            ],
                            "terms": ["HTTP", "request", "response", "status code", "stateless"],
                            "examples": [
                                "A 404 page translated for a stakeholder: asked for, not found",
                                "A login form carrying its data invisibly in a POST request",
                            ],
                            "demos": [],
                            "activities": [
                                "Match eight status codes to their meanings, then watch which codes a real site returns in the Network panel",
                            ],
                            "outcome": "The learner can read an HTTP exchange and explain any common status code.",
                            "hours": 1,
                        },
                        {
                            "title": "How a Browser Renders a Page, Step by Step",
                            "description": (
                                "After the response arrives, the browser parses the HTML into a structure, applies "
                                "styles, computes layout and paints pixels to the screen. Learners observe each "
                                "stage with view-only developer tools and record a timeline of one page load."
                            ),
                            "concepts": ["HTML as structure", "CSS as styling", "Layout and paint"],
                            "topics": [
                                "Parsing HTML into a document tree",
                                "Applying styles to each element",
                                "Layout: computing the size and position of everything",
                                "Paint: pixels reaching the screen",
                                "Watching requests, parsing and paint in developer tools",
                                "Why a slow page can be slow at different stages",
                            ],
                            "objectives": [
                                "Describe the rendering stages in order",
                                "Observe a page load in view-only developer tools",
                                "Connect a page-speed symptom to a rendering stage",
                            ],
                            "terms": ["HTML", "CSS", "layout", "paint", "developer tools"],
                            "examples": [
                                "A page briefly appearing unstyled while its style information arrives late",
                                "A timeline screenshot annotated from first request to final paint",
                            ],
                            "demos": [],
                            "activities": [
                                "Record one page load in the Network panel and annotate its phases from request to paint",
                            ],
                            "outcome": "The learner can narrate a page load from first byte to painted pixels.",
                            "hours": 1,
                        },
                    ],
                },
                {
                    "title": "Everyday Internet Services and the Engineer's Mental Map",
                    "description": (
                        "With the request journey mapped, this chapter zooms out to the services that carry daily "
                        "business: email, chat and ticketing systems, software as a service, downloads, streaming "
                        "and cloud sync, and the full internet footprint of one company. The course project "
                        "rehearses the whole journey for a customer audience."
                    ),
                    "understand": "Learners will understand how the everyday services of modern work fit the client-server and SaaS models, and how to map an organization's internet footprint.",
                    "why": "FDEs design and deploy exactly these kinds of systems inside customer businesses, so naming and mapping them is professional fluency.",
                    "topics": [
                        "Email, chat and ticketing compared",
                        "Software as a service",
                        "Downloads, streaming and cloud sync",
                        "A company's internet footprint",
                        "Enterprise systems preview",
                    ],
                    "terms": [
                        "SaaS", "ticketing system", "streaming", "cloud sync", "system of record",
                        "intranet", "enterprise system",
                    ],
                    "examples": [
                        "A support team triaging email, chat and ticket queues in one morning",
                        "A company's combined footprint: site, mail, storage and business apps",
                        "Choosing between downloading and streaming the same video",
                    ],
                    "demos": [],
                    "applications": [
                        "Mapping a customer's systems before a first discovery call",
                        "Explaining SaaS delivery to a buyer comparing products",
                        "Diagnosing sync conflicts for a field team",
                    ],
                    "exercises": [
                        "Compare email, chat and ticketing against five communication criteria",
                        "Map every internet service a real small business uses in one diagram",
                        "Draft the customer-facing explanation of one service's delivery model",
                    ],
                    "prerequisites": ["Chapter 8: clients, servers, HTTP and the web"],
                    "outcomes": [
                        "Compare email, chat and ticketing systems on their strengths",
                        "Explain SaaS and its delivery model",
                        "Distinguish downloads, streaming and cloud sync",
                        "Map an organization's internet footprint",
                    ],
                    "lessons": [
                        {
                            "title": "Email, Chat and Ticketing: Same Internet, Different Jobs",
                            "description": (
                                "Business conversation happens through three very different systems: "
                                "store-and-forward email, always-on chat and queue-style ticketing. Learners compare "
                                "them and learn when each one is the professional default."
                            ),
                            "concepts": ["Email's store-and-forward model", "Chat's real-time channels", "Ticketing as structured queues"],
                            "topics": [
                                "Email: messages stored and forwarded between servers",
                                "Chat: real-time channels replacing hallway conversation",
                                "Ticketing: every request tracked in a shared queue",
                                "Choosing the right channel for requests, records and urgent pings",
                                "Why support teams live in ticketing systems rather than inboxes",
                            ],
                            "objectives": [
                                "Explain how each of the three systems works at the network level",
                                "Choose the correct channel for five sample business situations",
                                "Describe why ticketing systems anchor professional support",
                            ],
                            "terms": ["store and forward", "channel", "ticket", "queue", "thread"],
                            "examples": [
                                "A support morning: email backlog, chat pings and a ticket queue all at once",
                                "A request lost in chat that a ticket would have preserved",
                            ],
                            "demos": [],
                            "activities": [
                                "Classify fifteen example messages into email, chat or ticket and defend each choice",
                            ],
                            "outcome": "The learner can route business communication to the right system and explain why.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Software as a Service: Renting Instead of Installing",
                            "description": (
                                "In the SaaS model, the vendor runs the software on its own servers and customers "
                                "use it through a browser, paying by subscription. Learners trace what that means "
                                "for updates, data and the customer's control."
                            ),
                            "concepts": ["The SaaS delivery model", "Subscriptions and access", "Vendor-hosted data"],
                            "topics": [
                                "The SaaS exchange: a subscription for browser access, nothing installed",
                                "Updates arriving silently on the vendor's schedule",
                                "Where the data lives and who can reach it",
                                "Comparing SaaS with installed software on control and cost",
                                "Why businesses assemble stacks of SaaS tools",
                            ],
                            "objectives": [
                                "Explain the SaaS model in customer terms",
                                "List what changes for updates, data location and control",
                                "Compare SaaS and installed software for a given need",
                            ],
                            "terms": ["SaaS", "subscription", "vendor", "hosting", "multi-tenant"],
                            "examples": [
                                "A design team using a browser-based tool with nothing installed on their laptops",
                                "A subscription ending and access disappearing the same day",
                            ],
                            "demos": [],
                            "activities": [
                                "List five SaaS tools a modern office might use and one installed alternative for each",
                            ],
                            "outcome": "The learner can explain SaaS delivery and its trade-offs to a buyer.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Downloads, Streaming and Cloud Sync",
                            "description": (
                                "Getting content can mean copying it whole, consuming it as it arrives, or keeping "
                                "copies synchronized across devices. The lesson separates those three models and "
                                "their bandwidth and storage consequences."
                            ),
                            "concepts": ["Downloads as full copies", "Streaming as progressive delivery", "Sync as mirrored copies"],
                            "topics": [
                                "Downloading: the whole file copied to your device first",
                                "Streaming: pieces arrive and play in order, nothing kept",
                                "Cloud sync: copies on every device kept mutually current",
                                "Bandwidth and storage consequences of each model",
                                "Conflicts: what sync does when two devices edit the same file",
                            ],
                            "objectives": [
                                "Distinguish the three delivery models precisely",
                                "Predict the bandwidth and storage demands of each",
                                "Explain a sync conflict and its resolution",
                            ],
                            "terms": ["download", "streaming", "cloud sync", "conflict", "offline copy"],
                            "examples": [
                                "Watching a film streamed versus downloading it for a flight",
                                "Two people editing a synced document from different cities",
                            ],
                            "demos": [],
                            "activities": [
                                "Trace one synced folder across two of your devices and document what appears where",
                            ],
                            "outcome": "The learner can explain how content reaches devices under each delivery model.",
                            "hours": 0.75,
                        },
                        {
                            "title": "Mapping a Company's Internet Footprint",
                            "description": (
                                "Every company projects itself onto the internet through a public site, mail "
                                "services, internal systems and hosted tools. Learners map one real small business "
                                "end to end, previewing the enterprise systems they will meet throughout the "
                                "programme and the course project."
                            ),
                            "concepts": ["Public-facing presence", "Internal and enterprise systems", "Footprint mapping"],
                            "topics": [
                                "The public layer: website, domains and mail addresses",
                                "The internal layer: intranets, file services and line-of-business systems",
                                "The hosted layer: subscription tools the company rents",
                                "Drawing the footprint: one diagram, three layers",
                                "A first look at enterprise systems the programme will revisit",
                            ],
                            "objectives": [
                                "Map a real company's internet services across three layers",
                                "Explain the role of each mapped service in one line",
                                "Present the map and defend its layer boundaries",
                                "Connect the map to the course project scenario",
                            ],
                            "terms": ["footprint", "intranet", "line-of-business system", "system of record", "enterprise system"],
                            "examples": [
                                "A ten-person agency's complete footprint drawn on one page",
                                "A retailer whose storefront, inventory and support live on three different layers",
                            ],
                            "demos": [],
                            "activities": [
                                "Research and diagram one real small business's internet services, layer by layer",
                                "Draft the opening page of the course project using your map as the scene-setting figure",
                            ],
                            "outcome": "The learner can produce and present a layered map of an organization's internet services.",
                            "hours": 1,
                        },
                    ],
                },
            ],
        },
    ],
}
