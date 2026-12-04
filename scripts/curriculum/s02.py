"""School 2 - Computer and Internet Fundamentals."""

from model import ch, mod, course, school

S2 = school(
    num=2,
    name="Computer and Internet Fundamentals",
    purpose=(
        "Explain how computers, operating systems, programs, files, networks and the web "
        "actually work, in the depth an engineer needs rather than a user needs."
    ),
    why=(
        "Every later debugging session - a program that will not run, a file that will not "
        "load, an API that will not answer - is a conversation with these fundamentals. FDEs "
        "diagnose problems on customer machines they did not build, which demands mental "
        "models, not memorized steps."
    ),
    prereqs=[1],
    outcomes=[
        "Explain what happens from double-clicking a program to output on screen.",
        "Read and produce CSV, JSON, XML and YAML files fluently and explain encodings.",
        "Describe what happens when a browser opens an HTTPS URL, step by step.",
        "Classify cloud service models (SaaS, PaaS, IaaS) and locate AI services among them.",
    ],
    tools=["A terminal", "A browser with developer tools", "Python interpreter (for verification)"],
    project={
        "name": "How the Internet Works, Explained",
        "what": "A short written and diagrammed explainer, aimed at a non-technical business reader, of what happens when they use a web application - from URL to rendered page - plus a small file-format conversion script.",
        "skills": ["Mental models of machines and networks", "Explaining technical concepts simply", "File-format fluency"],
    },
    skills=[
        "Computer architecture literacy", "Operating system literacy", "Text encoding fluency",
        "Structured file format fluency", "Networking fundamentals", "Cloud service model literacy",
    ],
    courses=[
        course(
            num=1,
            title="How Computers and Software Work",
            desc=(
                "Builds the machine-side mental model: hardware, operating systems, processes, "
                "runtimes and the file formats that carry data between systems."
            ),
            objectives=[
                "Describe the roles of CPU, memory and storage and their speed trade-offs.",
                "Explain what an operating system manages and why it exists.",
                "Trace the journey of a program from source code to a running process.",
                "Read and write the four structured file formats used throughout the industry.",
            ],
            modules=[
                mod(1, "Computer Architecture, Operating Systems and Programs", [
                    ch(1, "What a Computer Is: CPU, Memory, Storage and Their Trade-offs",
                       "Introduces the processor, memory and storage triangle and why data moves between them, using a restaurant-kitchen analogy.",
                       "Learner can predict which component limits a given workload.",
                       "Classify five workload cards as CPU-, memory- or storage-bound with reasons.",
                       2, ["The kitchen analogy: chef, counter, pantry", "Latency ladders in human terms", "Why engineers care about the bottleneck", "Reading a system monitor"]),
                    ch(2, "Operating Systems: What They Manage and Why They Exist",
                       "Explains the operating system as the referee of hardware: processes, memory isolation, file systems and permissions.",
                       "Learner can explain what the operating system does for a running program.",
                       "Write a journal explainer: what the OS does for a program, in five bullets.",
                       2.5, ["The referee between programs and hardware", "Processes and isolation", "File systems and permissions", "Where Windows, macOS and Linux differ"]),
                    ch(3, "Programs, Processes and How Software Actually Runs",
                       "Follows a program from source code through interpreter or compiler to a process with its own memory, stdin and stdout.",
                       "Learner can narrate the full journey of a Python script from file to output.",
                       "Run a Python script and identify its process, then kill and restart it deliberately.",
                       2.5, ["Source code, machine code and the gap between", "Interpreters vs compilers", "What a process is and owns", "Standard input and output"]),
                    ch(4, "Runtimes, Dependencies and Why 'It Works on My Machine' Happens",
                       "Explains language runtimes, versions and dependencies as the root of environment problems an FDE meets daily.",
                       "Learner can diagnose a version-mismatch error message to its cause.",
                       "Reproduce and then fix a deliberate runtime-version mismatch in a sample project.",
                       2.5, ["What a runtime is", "Versions and compatibility cliffs", "Dependencies as promises", "The anatomy of environment bugs"]),
                ]),
                mod(2, "Data Representation and Structured File Formats", [
                    ch(1, "Bits, Bytes and Binary in Practice",
                       "Grounds binary, bytes and hexadecimal enough to read sizes, memory addresses and hex dumps without fear.",
                       "Learner can convert between binary, decimal and hex for small values and read a file size in bytes.",
                       "Decode five short hex snippets into decimal and ASCII by hand, then verify in Python.",
                       2, ["Counting in bases without the math lecture", "Hexadecimal as shorthand", "Reading sizes: KB, KiB and friends", "Hex dumps and what they reveal"]),
                    ch(2, "Text Encoding: ASCII, Unicode and UTF-8",
                       "Explains characters versus bytes, why encoding bugs appear and why UTF-8 won - the single most common data-bug an FDE fixes.",
                       "Learner can diagnose and repair a mojibake string and explain its cause.",
                       "Repair a corrupted CSV export with mixed encodings and document the fix.",
                       2.5, ["Characters vs bytes", "How Unicode assigns numbers to characters", "UTF-8's clever trick", "Diagnosing the classic encoding bug"]),
                    ch(3, "Structured File Formats: CSV, JSON, XML and YAML",
                       "Teaches the four formats engineers exchange daily, their syntax rules and when each fits.",
                       "Learner can choose the right format for a scenario and read and write all four.",
                       "Convert a small dataset between CSV, JSON and YAML and note what changed.",
                       3, ["CSV: simple but ambiguous", "JSON: the web's lingua franca", "XML: where it still lives", "YAML: configuration's favorite, and its traps"]),
                    ch(4, "Binary and Document Formats: When Data Is Not Text",
                       "Covers binary files and office document formats, why they cannot be edited by hand, and how tools read them.",
                       "Learner can distinguish text from binary files and explain why a library is needed to read the latter.",
                       "Identify file types from magic bytes for five samples using a hex viewer.",
                       2, ["Magic bytes and file signatures", "PDF and Office formats from the outside", "Why libraries exist for binary formats", "Compression as a binary-format case study"]),
                ]),
            ],
        ),
        course(
            num=2,
            title="How the Internet and the Web Work",
            desc=(
                "Builds the network-side mental model: addresses, DNS, HTTP and HTTPS, clients "
                "and servers, and the cloud service models that host what FDEs deploy."
            ),
            objectives=[
                "Narrate what happens between typing a URL and seeing a page.",
                "Explain HTTP requests, responses, methods and status codes.",
                "Explain what HTTPS protects and what it does not.",
                "Classify SaaS, PaaS and IaaS and place AI services in the model.",
            ],
            modules=[
                mod(1, "Networking Fundamentals", [
                    ch(1, "Networks, IP Addresses and Ports",
                       "Explains how machines find each other - addresses, ports and the client-server conversation that happens over them.",
                       "Learner can explain an IP address, a port and why 443 matters.",
                       "Use ping and a browser to demonstrate reachability and record findings.",
                       2, ["Addresses on the network", "Ports as apartment numbers", "TCP: reliable delivery", "What localhost really means"]),
                    ch(2, "DNS and What Happens When You Open a Website",
                       "Follows a full page load: DNS lookup, connection, request, response, render - the story the school project retells.",
                       "Learner can narrate the journey of a URL in order, from keystroke to rendered page.",
                       "Trace one real page load in the browser network panel and write the timeline.",
                       2.5, ["The phone book of the internet", "Resolving a name step by step", "Caches at every layer", "Reading the network panel"]),
                    ch(3, "HTTP: Requests, Responses and Status Codes",
                       "Teaches the request-response contract: methods, headers, bodies and the status-code families every engineer reads daily.",
                       "Learner can read a raw HTTP exchange and predict the effect of changing a method or header.",
                       "Inspect five API calls in the browser and log method, path and status.",
                       3, ["The request line and the response line", "Methods and their intent", "Headers as the envelope", "Status-code families and what to do with each"]),
                    ch(4, "HTTPS, Certificates and Why Customers Care",
                       "Explains transport encryption, certificates and trust - and why a customer will not use an insecure deployment.",
                       "Learner can explain what HTTPS protects, what it does not and how a certificate is trusted.",
                       "Compare an http and https request in the browser and document the differences.",
                       2, ["Encryption in transit, plainly", "Certificates and the chain of trust", "The padlock and what it means", "Mixed content and its warnings"]),
                ]),
                mod(2, "The Web Platform and Cloud Services", [
                    ch(1, "Clients, Servers and the Request-Response Cycle",
                       "Contrasts client and server responsibilities and previews the frontend-backend split learners will build in Stages 2 and 3.",
                       "Learner can assign a given task to the client or the server with a reason.",
                       "Sort 10 tasks into client and server columns and defend two edge cases.",
                       2, ["What each side does well", "Where business logic lives", "Thin vs thick clients", "The split you will build later"]),
                    ch(2, "Browsers, HTML, CSS and JavaScript: A First Look",
                       "Previews the three languages of the browser and how they cooperate, before School 9 teaches them properly.",
                       "Learner can say what HTML, CSS and JavaScript each contribute to a page.",
                       "Use the browser element inspector to change a live page's text and styles.",
                       2, ["HTML: the skeleton", "CSS: the appearance", "JavaScript: the behavior", "The inspector as a learning tool"]),
                    ch(3, "APIs: How Programs Talk to Programs",
                       "Introduces application programming interfaces conceptually, from language libraries to web APIs, as the connective tissue of FDE work.",
                       "Learner can explain an API to a business stakeholder and give two examples.",
                       "Call a public web API from the browser and from Python and compare.",
                       2.5, ["Interfaces as contracts", "Library APIs vs web APIs", "Request-response without a browser", "Where APIs appear in FDE work"]),
                    ch(4, "Cloud Services Mental Model: SaaS, PaaS and IaaS",
                       "Classifies cloud service models and places managed databases, model APIs and deployment platforms in the map.",
                       "Learner can classify a named cloud offering into the right model and explain who manages what.",
                       "Place 12 cloud offerings on the SaaS-PaaS-IaaS map with one-line reasons.",
                       2.5, ["Someone else's computer, usefully", "The responsibility ladder", "Managed databases and model APIs", "Where this programme deploys its labs"]),
                    ch(5, "Where AI Services Fit in the Picture",
                       "Places model APIs, vector databases and AI features into the internet and cloud models just learned.",
                       "Learner can sketch where a model API call sits in a web application architecture.",
                       "Sketch the architecture of a browser chat application from memory in the journal.",
                       2, ["Model APIs as just another API", "Why AI features often need new data stores", "Latency and cost as first-class design facts", "The sketch you will build in Stage 3"]),
                ]),
            ],
        ),
    ],
)
