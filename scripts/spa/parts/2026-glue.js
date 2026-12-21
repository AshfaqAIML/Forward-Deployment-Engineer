/* ============ 2026 FDE PROGRAMME — Course A1 (fde_a1), Stage ps1 ============
   Educational content generated under the revised Prompt 4 workflow, strictly
   from the master curriculum syllabus entry A1-C01-L01 (page 22 of
   FDE_Programme_Master_Curriculum_Architecture.pdf, v1.0). Titles, module and
   chapter names are the curriculum's own, verbatim. One unit at a time. */

/* ---------------- 2026 Programme: Course A1 — Module A1-M01, Chapter A1-C01, Lesson A1-C01-L01 ---------------- */


/* ================= 2026 FDE PROGRAMME — Course B1 (fde_b1), School B =================
   Complete approved course syllabus. Only B1-C01 has interactive lessons at this release. */
syllabus({
  id: "fde_b1", status: "live", hours: 30,
  note: "Master curriculum B1: 3 modules, 8 chapters and 24 lessons. B1-C01 is published interactively; the remaining structure is approved syllabus, not yet taught.",
  audience: "Absolute beginners who have completed Courses A1 and A2. Computer-systems concepts are introduced from first principles.",
  outcomes: [
  "Learners can explain how a CPU executes instructions and how memory tiers differ in speed and purpose",
  "Learners can convert between decimal, binary and hexadecimal and explain how bits encode text and media",
  "Learners can describe what an operating system manages and distinguish programs, processes and virtual machines",
  "Learners can trace a URL from DNS resolution through IP routing and HTTP to a rendered page",
  "Learners can interpret HTTP status codes, headers and TLS indicators in browser developer tools",
  "Learners can distinguish compiled, interpreted and packaged software and explain dependency conflicts",
  "Learners can compare SaaS, on-premise and cloud delivery models against customer constraints"
],
  tools: [
  "Windows Task Manager and macOS Activity Monitor",
  "Browser developer tools (Network panel)",
  "Hex viewer (HxD or xxd)",
  "Windows Calculator in Programmer mode",
  "nslookup and dig for DNS lookups",
  "VirtualBox for guided virtual machine demonstrations",
  "Wireshark (guided demonstration only)"
],
  assessment: "A written and oral 'explain the machine' examination in which learners walk a non-technical audience from pressing Enter on a URL to seeing a rendered page, plus a practical quiz on binary conversion, HTTP responses and software delivery models.",
  projects: [
  "Anatomy of a Web Page Load — capture and annotate a full DNS-to-render trace of a favourite website using browser developer tools",
  "Data Representation Drill — hand-convert numbers and characters between decimal, binary and hexadecimal, including a short encoded message",
  "Software Journey Map — document the path of one open-source program from source repository to installed, running application",
  "Delivery Model Comparison Matrix — classify ten real software products as SaaS, on-premise or cloud-hosted with justifications"
],
  prereqCodes: ["fde_a2"],
  modules: [
    { title: "Computer Architecture, Data Representation and Operating Systems", chapters: [
      { title: "The Machine Underneath: CPUs, Memory and Storage", lessons: [L("What a Computer Actually Is: Input, Processing, Output", 90), L("Inside the CPU: The Fetch-Decode-Execute Cycle", 90), L("From Registers to Hard Drives: The Memory Hierarchy", 60)] },
      { title: "Bits, Bytes and Number Systems: How Computers Represent Everything", lessons: [L("Counting in Binary: How Two Digits Represent Any Number", 60), L("Hexadecimal: The Programmer's Shorthand for Bit Patterns", 60), L("From Bits to Meaning: Encoding Numbers, Text, Images and Sound", 90)] },
      { title: "What an Operating System Actually Does", lessons: [L("The OS as Manager: Processes, Memory and Devices", 90), L("Programs versus Processes: How Many Apps Run at Once", 60), L("Virtual Machines and Hypervisors: Many Computers on One Host", 60)] }
    ] },
    { title: "Networks, the Internet and the Web Platform", chapters: [
      { title: "How Data Travels: Packets, Addresses and Routing", lessons: [L("What a Network Is and Why Clients Ask Servers", 60), L("IP Addresses, Ports and the Journey of a Packet", 90), L("DNS: How Names Become Addresses", 90)] },
      { title: "HTTP, the Web Platform and How Browsers Work", lessons: [L("Anatomy of an HTTP Request and Response", 90), L("Status Codes, Cookies and Staying Logged In", 60), L("Inside the Browser: Rendering, JavaScript and Where APIs Live", 90)] },
      { title: "TLS, Latency and the Realities of Network Performance", lessons: [L("TLS and the Padlock: What HTTPS Actually Protects", 60), L("Latency versus Bandwidth: Why Fast Connections Still Feel Slow", 60), L("Where APIs Live: Servers, Datacentres and the Cloud", 60)] }
    ] },
    { title: "How Software Is Built, Packaged and Run", chapters: [
      { title: "From Source Code to Running Program", lessons: [L("Source Code, Machine Code and What a Compiler Does", 90), L("Interpreters and Why Python Behaves Differently from C", 90), L("Runtimes and Environments: Why the Same Program Differs Across Machines", 60)] },
      { title: "Packages, Installers and the Software Delivery Models", lessons: [L("What a Package Is: Libraries, Versions and Dependencies", 90), L("Package Managers and Installers: How Software Reaches Machines", 60), L("SaaS versus On-Premise versus Cloud: Where Enterprise Software Runs", 90)] }
    ] }
  ]
});


/* 2026 master curriculum — School B, Course B1. Stage S1 is shared with School A;
   schoolKey identifies the official school independently from the legacy stage phase. */
COURSES.push({
  id: "fde_b1", code: null, stage: "ps1", school: "T", schoolKey: "T",
  subjectKey: "fde", status: "in_progress", sort: 54,
  title: "How Computers, Operating Systems and the Internet Work", subject: "FDE Practice", difficulty: "Beginner",
  blurb: "This course gives absolute beginners a complete, first-principles mental model of the machines they will work on for the rest of their careers. Learners study computer hardware (CPU, memory, storage), binary and hexadecimal data representation, and what operating systems actually do. The second third explains networks: packets, IP addresses, DNS, HTTP, browsers, TLS, latency and bandwidth, ending with where APIs live. The final third follows software from source code to running program: compilers versus interpreters, packages, dependencies, runtimes, and the SaaS, on-premise and cloud delivery models. Every concept is anchored in observable behaviour — the Task Manager, browser developer tools and hex viewers make the invisible visible.",
  prereq: "A1 and A2 — complete the preceding School A courses before starting B1.",
  objectives: ["Learners can explain how a CPU executes instructions and how memory tiers differ in speed and purpose","Learners can convert between decimal, binary and hexadecimal and explain how bits encode text and media","Learners can describe what an operating system manages and distinguish programs, processes and virtual machines","Learners can trace a URL from DNS resolution through IP routing and HTTP to a rendered page","Learners can interpret HTTP status codes, headers and TLS indicators in browser developer tools","Learners can distinguish compiled, interpreted and packaged software and explain dependency conflicts","Learners can compare SaaS, on-premise and cloud delivery models against customer constraints"]
});
