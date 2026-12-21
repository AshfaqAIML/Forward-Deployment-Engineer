# Inside the CPU: The Fetch-Decode-Execute Cycle

> **B1-C01-L02 · B1 — Chapter: The Machine Underneath: CPUs, Memory and Storage**
> **Guided time: 90 minutes**
> **Module: Computer Architecture, Data Representation and Operating Systems**

## Learning objectives

- Trace an instruction through fetch, decode and execute.
- Explain what the program counter and registers hold.
- Describe the roles of the arithmetic logic unit, clock speed and processor cores.
- Use observable workload evidence to avoid assuming that a faster CPU fixes every slowdown.

A program is not completed in one mysterious action. The CPU works through instructions. A simplified model of this repeating process is the fetch-decode-execute cycle: the processor fetches an instruction, decodes what it requests and executes the operation. The result is made available to later instructions, and the cycle continues.

The program counter (PC) is a CPU register that holds an address identifying the next instruction to fetch. Think of it as a bookmark in the instruction sequence. It does not contain the whole program or the result of the current calculation. A normal sequential instruction advances the PC; a jump or branch can direct it to a different address.

*The simplified instruction cycle*

| Stage | What the CPU does | Question it answers |
| --- | --- | --- |
| Fetch | Use the program counter to locate and obtain the next instruction | Which instruction comes next? |
| Decode | Interpret the instruction's encoded operation and required values | What work is requested? |
| Execute | Perform arithmetic, comparison, movement or memory access | What result or state change is produced? |
| Continue | Make the result available and identify the next instruction | Where does execution go next? |

During fetch, the CPU uses the PC to locate the next instruction in the memory system. During decode, control logic interprets the instruction's representation and determines the requested operation and resources. During execute, the processor performs the operation. An arithmetic logic unit (ALU) may handle arithmetic or logical operations; other instructions may move data, access memory or change the PC.

Registers are tiny, very fast storage locations inside the CPU. They hold values needed immediately, such as operands, addresses, counters and intermediate results. They are not a general-purpose file store and are not the same thing as RAM.

The following instruction names are invented for teaching and are not commands for a real processor: LOAD R1, 4; ADD R1, 3; STORE R1, 100. Start with the PC at instruction 1. Fetch the card named by the PC, explain its meaning, perform the action and advance the PC. The final state is R1 = 7 and memory location 100 = 7.

*Worked three-instruction trace*

| Step | PC before fetch | Instruction | Action | R1 after execution | Memory[100] |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | LOAD R1, 4 | Put 4 into R1 | 4 | unchanged |
| 2 | 2 | ADD R1, 3 | Add 3 to R1 | 7 | unchanged |
| 3 | 3 | STORE R1, 100 | Copy R1 to memory address 100 | 7 | 7 |

Real processors use more complex instruction formats and often overlap work. Pipelining allows stages of different instructions to be in progress at the same time. Multiple cores can execute instruction streams concurrently. These techniques change performance and timing, but the fetch-decode-execute model remains a useful explanation of what an instruction asks the CPU to do.

Clock speed is commonly expressed in gigahertz (GHz). It describes a clock rate, not a direct measure of useful application work per second. Processors differ in the work completed per cycle, supported instructions, cache, power limits and ability to change frequency. A core is an execution unit within a processor. More cores can help software that divides work into concurrent tasks, but a single-threaded task may rely mainly on one core.

A larger GHz number or a greater core count does not guarantee that every application becomes proportionally faster. If a task waits for storage or lacks enough memory, adding CPU cores may change little. The useful question is: what workload is running, and which resource is limiting it?

Observe CPU, memory and disk activity in Windows Task Manager or macOS Activity Monitor while the machine is idle and while it performs a chosen task. Record readings over time rather than relying on one snapshot. Sustained high CPU use may indicate computation is limiting progress; low CPU use with high disk activity may suggest the processor is waiting for storage. Background tasks and scheduling can influence every observation.

> **⚠ Common mistakes** — Common mistakes: believing the PC stores a calculation result; treating registers as RAM; assuming one clock tick equals one completed instruction; assuming more cores always make software faster; and confusing high-level Python or C code with the machine instructions eventually executed by the CPU.

---

### Exercise

Hand-trace this five-instruction teaching program. Start with R1 = 0, R2 = 0 and memory[200] = 0: (1) LOAD R1, 6; (2) LOAD R2, 2; (3) ADD R1, R2; (4) MULTIPLY R1, 2; (5) STORE R1, 200. Record PC, instruction, action, R1, R2 and memory[200] after every step.

> **Hint** — Update only the values changed by each instruction. LOAD changes a register, ADD updates R1 using R2, MULTIPLY changes R1, and STORE copies R1 to memory. The PC advances to the next instruction in this simple sequence.

> **Worked solution** — After step 1: R1=6, R2=0, memory[200]=0. After step 2: R1=6, R2=2, memory[200]=0. After step 3: R1=8, R2=2, memory[200]=0. After step 4: R1=16, R2=2, memory[200]=0. After step 5: R1=16, R2=2, memory[200]=16. The final stored result is 16.

---

## Knowledge check

**Q1. What does the program counter normally identify?**

   A. The value of the latest arithmetic result
✓ B. The address of the next instruction to fetch
   C. The amount of RAM currently free
   D. The number of CPU cores

*Answer: B. The PC points to the next instruction address. It is not the whole program or the current calculation result.*

**Q2. Which CPU component commonly performs arithmetic and logical operations?**

   A. Hard drive controller
   B. Display adapter
✓ C. Arithmetic logic unit (ALU)
   D. Program counter

*Answer: C. The ALU performs arithmetic and logical operations as part of instruction execution.*

**Q3. A customer says an application is slow. CPU use is low while disk activity remains high during file loading. What is the best first conclusion?**

   A. The CPU definitely needs replacing
✓ B. The workload may be waiting on storage; collect process and disk evidence before recommending an upgrade
   C. The program counter is broken
   D. More CPU cores will guarantee a fix

*Answer: B. The measurements suggest a possible disk bottleneck, but they are not conclusive alone. Identify the process and workload and gather evidence before recommending hardware.*
