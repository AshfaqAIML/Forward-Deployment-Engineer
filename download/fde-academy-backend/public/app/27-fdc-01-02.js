lesson({
  id: "fdc-1", course: "fde_b1", stage: "ps1",
  module: "Computer Architecture, Data Representation and Operating Systems",
  chapter: "The Machine Underneath: CPUs, Memory and Storage", minutes: 90,
  title: "What a Computer Actually Is: Input, Processing, Output",
  objectives: [
  "Describe a computer as an input-processing-output machine whose behaviour is directed by stored instructions.",
  "Distinguish input, processing, storage and output in a familiar computing task.",
  "Explain the separate responsibilities of hardware and software.",
  "Explain why stored instructions allow one general-purpose machine to perform many tasks."
],
  blocks: [
  {
    "t": "p",
    "x": "Imagine typing a short message and pressing Save. The keyboard sends information into the computer. An application interprets the key events, updates the working document and asks the operating system to save the file. The screen displays the result. This ordinary action uses input, processing, storage and output. A useful first model is Input → Processing → Output, with storage supporting the process."
  },
  {
    "t": "p",
    "x": "A computer is a programmable machine that represents information in a form its components can handle and carries out instructions. It does not understand human intention. Its behaviour follows instructions, data, configuration and the physical capabilities of its components."
  },
  {
    "t": "table",
    "caption": "The four functional roles in a computer system",
    "headers": [
      "Function",
      "Meaning",
      "Examples"
    ],
    "rows": [
      [
        "Input",
        "Information or commands entering a system",
        "Keyboard events, mouse clicks, microphone audio, camera images, sensor readings, network requests"
      ],
      [
        "Processing",
        "Operations performed on data by following instructions",
        "Arithmetic, comparisons, validation, sorting and image compression"
      ],
      [
        "Storage",
        "Keeping instructions or data available",
        "RAM for active work; SSD or HDD for persistent files"
      ],
      [
        "Output",
        "Information leaving the system for a person or another component",
        "Display pixels, sound, printed pages, saved files and API responses"
      ]
    ]
  },
  {
    "t": "p",
    "x": "Input devices provide signals or data; they do not decide what those signals mean to an application. A keyboard supplies a key event, while software decides whether that event inserts a character, triggers a shortcut or is ignored. Input can also arrive from a file, scanner, sensor, network connection or another program."
  },
  {
    "t": "p",
    "x": "Processing means carrying out operations on data. The central processing unit (CPU) executes machine instructions for general-purpose work. A graphics processor or other specialised component may handle particular workloads. Simple checks, such as testing whether a form field is empty, are processing just as much as a large numerical calculation."
  },
  {
    "t": "p",
    "x": "Storage has different timescales. A running program uses working memory for instructions and data it needs quickly. Files and installed applications are kept in persistent storage so they remain available after power is removed. In technical conversations, do not use RAM and storage as though they were the same thing: RAM is working memory; an SSD or hard drive is persistent storage."
  },
  {
    "t": "p",
    "x": "Output is not limited to a screen. A display presents pixels, speakers produce sound, a printer creates a physical copy, and a server can send a structured response to an API client without showing a graphical interface."
  },
  {
    "t": "p",
    "x": "Hardware is the physical equipment: CPU, memory chips, storage devices, keyboard, display and network interface. Software is the collection of programs and instructions that direct the hardware. Hardware supplies physical capabilities; software applies rules and arranges those capabilities into useful behaviour. The operating system manages shared resources, while an application performs a user's task."
  },
  {
    "t": "p",
    "x": "The stored-program concept is the idea that program instructions are stored in memory in a form the machine can fetch and execute. Data is also represented in memory. A laptop can run a spreadsheet in the morning and a browser in the afternoon without replacing its CPU, keyboard or RAM; the programs and data loaded into the machine change. This is a useful first model, not a claim that every modern computer has an identical internal architecture."
  },
  {
    "t": "callout",
    "style": "info",
    "x": "Troubleshooting habit: replace “the computer got it wrong” with specific questions. What input arrived? Which instructions or configuration were applied? What data was processed? Where was it stored? What output was produced? Which layer might have failed?"
  },
  {
    "t": "p",
    "x": "Safe demonstration: on a spare computer with work saved and a recovery input method available, predict what happens when the mouse and keyboard are disconnected. The screen may continue showing information and the CPU and storage may keep operating, but those devices no longer provide their usual input events. Reconnect them and explain the observation using the four functions. Do not disconnect devices from an active system containing unsaved work."
  },
  {
    "t": "table",
    "caption": "Worked example: saving a document",
    "headers": [
      "Step",
      "What happens",
      "Main role"
    ],
    "rows": [
      [
        "1. Press a key",
        "The keyboard produces an input event",
        "Input"
      ],
      [
        "2. Interpret the event",
        "The application maps the event to a character or command",
        "Processing"
      ],
      [
        "3. Update the document",
        "The application changes its working data",
        "Processing and working memory"
      ],
      [
        "4. Press Save",
        "The application asks the operating system to write the file",
        "Processing / storage request"
      ],
      [
        "5. Write the file",
        "The storage device records the file data",
        "Persistent storage"
      ],
      [
        "6. Show confirmation",
        "The application displays a saved state or message",
        "Output"
      ]
    ]
  },
  {
    "t": "p",
    "x": "For an FDE, this model creates a practical discovery checklist. Ask whether a customer enters information through a browser, scanner or batch file; where it is processed; whether it is held in RAM, a local file, a database or cloud storage; and where the result appears. When a customer says a save failed, establish whether the application accepted the input, processed the request, reached persistent storage and reported the result accurately."
  },
  {
    "t": "callout",
    "style": "warn",
    "x": "Common mistakes: calling RAM and storage the same thing; assuming output always means a screen; treating hardware as if it decides business meaning; assuming a stored-program machine always executes correct instructions; and treating the four functions as four separate boxes present in every real computer."
  },
  {
    "t": "exercise",
    "prompt": "Draw a laptop as a four-part system. Label input, processing, storage and output, then add arrows for typing and saving a short document. Under the diagram, explain why the same physical laptop can run different applications.",
    "hint": "Label the information flow, not just the physical components. Identify which part supplies the key event, which software interprets it, where working information is held, where the file is saved and how the result is shown.",
    "solution": "A strong diagram shows a keyboard or other source sending an input event; the application and CPU processing it; working data in RAM; the operating system and storage device writing a persistent file; and the display or another interface presenting the result. The same laptop can run different applications because software instructions and data change while the underlying hardware remains available."
  }
],
  quiz: [
  {
    "q": "Which statement best describes the input-processing-output model?",
    "options": [
      "A computer only accepts keyboard input and displays screen output",
      "A computer receives information, applies instructions to it and produces a result, with storage supporting the work",
      "A computer stores every result permanently before processing begins",
      "A computer decides what a user intends before executing a task"
    ],
    "answer": 1,
    "why": "The model describes functional roles. Input supplies information, processing follows instructions, output presents or sends a result, and storage supports working and persistent information."
  },
  {
    "q": "What is the stored-program concept?",
    "options": [
      "Every application is permanently wired into the CPU",
      "Program instructions are stored in memory so a machine can fetch and execute them",
      "All files must remain in RAM after shutdown",
      "The operating system stores a copy of every user action"
    ],
    "answer": 1,
    "why": "Stored instructions let one general-purpose machine perform different tasks by loading different programs and data."
  },
  {
    "q": "A server returns JSON to another service but has no user-facing screen. Which function is the response?",
    "options": [
      "Input",
      "Processing",
      "Storage",
      "Output"
    ],
    "answer": 3,
    "why": "Output can be a network response or data sent to another component; it does not have to be visual."
  }
]
});

/* ---------------- 2026 Programme: Course B1 — Module B1-M01, Chapter B1-C01, Lesson B1-C01-L02 ---------------- */
lesson({
  id: "fdc-2", course: "fde_b1", stage: "ps1",
  module: "Computer Architecture, Data Representation and Operating Systems",
  chapter: "The Machine Underneath: CPUs, Memory and Storage", minutes: 90,
  title: "Inside the CPU: The Fetch-Decode-Execute Cycle",
  objectives: [
  "Trace an instruction through fetch, decode and execute.",
  "Explain what the program counter and registers hold.",
  "Describe the roles of the arithmetic logic unit, clock speed and processor cores.",
  "Use observable workload evidence to avoid assuming that a faster CPU fixes every slowdown."
],
  blocks: [
  {
    "t": "p",
    "x": "A program is not completed in one mysterious action. The CPU works through instructions. A simplified model of this repeating process is the fetch-decode-execute cycle: the processor fetches an instruction, decodes what it requests and executes the operation. The result is made available to later instructions, and the cycle continues."
  },
  {
    "t": "p",
    "x": "The program counter (PC) is a CPU register that holds an address identifying the next instruction to fetch. Think of it as a bookmark in the instruction sequence. It does not contain the whole program or the result of the current calculation. A normal sequential instruction advances the PC; a jump or branch can direct it to a different address."
  },
  {
    "t": "table",
    "caption": "The simplified instruction cycle",
    "headers": [
      "Stage",
      "What the CPU does",
      "Question it answers"
    ],
    "rows": [
      [
        "Fetch",
        "Use the program counter to locate and obtain the next instruction",
        "Which instruction comes next?"
      ],
      [
        "Decode",
        "Interpret the instruction's encoded operation and required values",
        "What work is requested?"
      ],
      [
        "Execute",
        "Perform arithmetic, comparison, movement or memory access",
        "What result or state change is produced?"
      ],
      [
        "Continue",
        "Make the result available and identify the next instruction",
        "Where does execution go next?"
      ]
    ]
  },
  {
    "t": "p",
    "x": "During fetch, the CPU uses the PC to locate the next instruction in the memory system. During decode, control logic interprets the instruction's representation and determines the requested operation and resources. During execute, the processor performs the operation. An arithmetic logic unit (ALU) may handle arithmetic or logical operations; other instructions may move data, access memory or change the PC."
  },
  {
    "t": "p",
    "x": "Registers are tiny, very fast storage locations inside the CPU. They hold values needed immediately, such as operands, addresses, counters and intermediate results. They are not a general-purpose file store and are not the same thing as RAM."
  },
  {
    "t": "p",
    "x": "The following instruction names are invented for teaching and are not commands for a real processor: LOAD R1, 4; ADD R1, 3; STORE R1, 100. Start with the PC at instruction 1. Fetch the card named by the PC, explain its meaning, perform the action and advance the PC. The final state is R1 = 7 and memory location 100 = 7."
  },
  {
    "t": "table",
    "caption": "Worked three-instruction trace",
    "headers": [
      "Step",
      "PC before fetch",
      "Instruction",
      "Action",
      "R1 after execution",
      "Memory[100]"
    ],
    "rows": [
      [
        "1",
        "1",
        "LOAD R1, 4",
        "Put 4 into R1",
        "4",
        "unchanged"
      ],
      [
        "2",
        "2",
        "ADD R1, 3",
        "Add 3 to R1",
        "7",
        "unchanged"
      ],
      [
        "3",
        "3",
        "STORE R1, 100",
        "Copy R1 to memory address 100",
        "7",
        "7"
      ]
    ]
  },
  {
    "t": "p",
    "x": "Real processors use more complex instruction formats and often overlap work. Pipelining allows stages of different instructions to be in progress at the same time. Multiple cores can execute instruction streams concurrently. These techniques change performance and timing, but the fetch-decode-execute model remains a useful explanation of what an instruction asks the CPU to do."
  },
  {
    "t": "p",
    "x": "Clock speed is commonly expressed in gigahertz (GHz). It describes a clock rate, not a direct measure of useful application work per second. Processors differ in the work completed per cycle, supported instructions, cache, power limits and ability to change frequency. A core is an execution unit within a processor. More cores can help software that divides work into concurrent tasks, but a single-threaded task may rely mainly on one core."
  },
  {
    "t": "p",
    "x": "A larger GHz number or a greater core count does not guarantee that every application becomes proportionally faster. If a task waits for storage or lacks enough memory, adding CPU cores may change little. The useful question is: what workload is running, and which resource is limiting it?"
  },
  {
    "t": "p",
    "x": "Observe CPU, memory and disk activity in Windows Task Manager or macOS Activity Monitor while the machine is idle and while it performs a chosen task. Record readings over time rather than relying on one snapshot. Sustained high CPU use may indicate computation is limiting progress; low CPU use with high disk activity may suggest the processor is waiting for storage. Background tasks and scheduling can influence every observation."
  },
  {
    "t": "callout",
    "style": "warn",
    "x": "Common mistakes: believing the PC stores a calculation result; treating registers as RAM; assuming one clock tick equals one completed instruction; assuming more cores always make software faster; and confusing high-level Python or C code with the machine instructions eventually executed by the CPU."
  },
  {
    "t": "exercise",
    "prompt": "Hand-trace this five-instruction teaching program. Start with R1 = 0, R2 = 0 and memory[200] = 0: (1) LOAD R1, 6; (2) LOAD R2, 2; (3) ADD R1, R2; (4) MULTIPLY R1, 2; (5) STORE R1, 200. Record PC, instruction, action, R1, R2 and memory[200] after every step.",
    "hint": "Update only the values changed by each instruction. LOAD changes a register, ADD updates R1 using R2, MULTIPLY changes R1, and STORE copies R1 to memory. The PC advances to the next instruction in this simple sequence.",
    "solution": "After step 1: R1=6, R2=0, memory[200]=0. After step 2: R1=6, R2=2, memory[200]=0. After step 3: R1=8, R2=2, memory[200]=0. After step 4: R1=16, R2=2, memory[200]=0. After step 5: R1=16, R2=2, memory[200]=16. The final stored result is 16."
  }
],
  quiz: [
  {
    "q": "What does the program counter normally identify?",
    "options": [
      "The value of the latest arithmetic result",
      "The address of the next instruction to fetch",
      "The amount of RAM currently free",
      "The number of CPU cores"
    ],
    "answer": 1,
    "why": "The PC points to the next instruction address. It is not the whole program or the current calculation result."
  },
  {
    "q": "Which CPU component commonly performs arithmetic and logical operations?",
    "options": [
      "Hard drive controller",
      "Display adapter",
      "Arithmetic logic unit (ALU)",
      "Program counter"
    ],
    "answer": 2,
    "why": "The ALU performs arithmetic and logical operations as part of instruction execution."
  },
  {
    "q": "A customer says an application is slow. CPU use is low while disk activity remains high during file loading. What is the best first conclusion?",
    "options": [
      "The CPU definitely needs replacing",
      "The workload may be waiting on storage; collect process and disk evidence before recommending an upgrade",
      "The program counter is broken",
      "More CPU cores will guarantee a fix"
    ],
    "answer": 1,
    "why": "The measurements suggest a possible disk bottleneck, but they are not conclusive alone. Identify the process and workload and gather evidence before recommending hardware."
  }
]
});

/* ---------------- 2026 Programme: Course B1 — Module B1-M01, Chapter B1-C01, Lesson B1-C01-L03 ---------------- */
