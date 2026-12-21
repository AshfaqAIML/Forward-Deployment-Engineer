/* ---------------- 2026 Programme: Course B1 — Module B1-M01, Chapter B1-C01, Lesson B1-C01-L01 ---------------- */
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
