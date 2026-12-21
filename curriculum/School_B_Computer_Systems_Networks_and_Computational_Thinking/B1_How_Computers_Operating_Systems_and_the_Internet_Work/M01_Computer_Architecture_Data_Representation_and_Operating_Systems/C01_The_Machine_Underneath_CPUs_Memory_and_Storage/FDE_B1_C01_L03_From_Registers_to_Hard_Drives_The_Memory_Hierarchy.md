# From Registers to Hard Drives: The Memory Hierarchy

> **B1-C01-L03 · B1 — Chapter: The Machine Underneath: CPUs, Memory and Storage**
> **Guided time: 60 minutes**
> **Module: Computer Architecture, Data Representation and Operating Systems**

## Learning objectives

- Order registers, cache, RAM and persistent storage by typical speed and capacity.
- Distinguish volatile working memory from persistent storage.
- Explain cache hits, cache misses, latency, bandwidth and paging at an introductory level.
- Classify workloads as CPU-bound, memory-bound or disk-bound using observable evidence.

A computer has several kinds of memory because no single technology is simultaneously the fastest, largest and cheapest. The memory hierarchy balances speed, capacity and cost. The simplified order used here is registers, cache, RAM and persistent storage. The ranking is a teaching model; particular architectures and devices vary.

*The four main tiers of the memory hierarchy*

| Tier | Typical location / technology | Relative speed | Typical capacity | Power-off persistence |
| --- | --- | --- | --- | --- |
| Registers | Inside a CPU core | Fastest in this comparison | Tiny | No |
| Cache | On or very close to the CPU; commonly SRAM | Very fast | Small | No |
| RAM | Main memory; commonly DRAM | Fast, but slower than cache | Larger than cache | Usually no |
| Persistent storage | SSD flash or HDD magnetic media | Slower than RAM for ordinary access | Large | Yes, subject to device health and correct writes |

Registers are tiny storage locations inside the CPU. They hold values needed immediately by instructions: operands, addresses, counters and intermediate results. They have very limited capacity compared with RAM, but access is extremely fast because they are part of the processor.

A cache is a small, fast memory that keeps copies of data or instructions the processor may need again. When requested data is found, it is a cache hit. When it is not found, it is a cache miss and the system obtains the data from a lower level. A miss does not mean data is lost; it means the requested copy was not in that cache at that moment. Cache benefits from locality: recently used data or nearby addresses are often needed again.

Random access memory (RAM) is the main working memory used by running programs and the operating system. It holds instructions and data active tasks need. Ordinary system RAM is usually volatile: its contents are not retained when power is removed. RAM capacity affects how much active work can remain readily available.

When physical memory pressure becomes high, an operating system may reclaim memory, compress it or move less-active pages to a storage-backed paging area. The exact mechanism differs by operating system. Because storage is slower than RAM, heavy paging can make a system feel much slower. Do not assume every slowdown is caused by insufficient RAM; measure the workload.

Persistent storage keeps information when power is removed. A solid-state drive (SSD) stores data in flash memory and has no spinning disks. A hard disk drive (HDD) stores data on rotating magnetic media. SSDs generally provide lower access latency for many random-access workloads. HDDs can offer large capacities at lower cost per unit in some use cases. Actual results depend on the device, interface, controller and workload.

Persistent storage is not simply slower RAM. Programs load or map information through the operating system and memory system, and operating systems may cache file data. The distinction between working memory and durable storage remains important when diagnosing customer systems.

Latency is the delay before a requested operation begins to deliver useful data. Bandwidth is the amount of data transferred per unit of time once transfer is under way. A device can offer high sequential bandwidth but higher latency for many small random requests. Copying one large file and opening thousands of small files can therefore stress storage differently.

A cold-start and repeated-access demonstration can illustrate caching. Time the first opening of a modest application or spreadsheet, close it, then time the second opening. The second may be faster because some data is already in RAM or an operating-system cache. This is not proof of a particular CPU cache level: application state, background activity, network conditions and other factors can influence the result.

*Diagnosing common workload constraints*

| Workload class | Possible evidence | Example |
| --- | --- | --- |
| CPU-bound | Sustained high CPU use while memory pressure and disk activity remain comparatively low | Video encoding or numerical computation |
| Memory-bound | High memory pressure, frequent paging, or a working set larger than available memory | Several large applications open together |
| Disk-bound | The task waits for storage; disk activity is high and CPU use may be comparatively low | Loading thousands of small project files |

These labels describe constraints, not permanent identities. The same application can be CPU-bound while calculating, memory-bound while handling a large working set and disk-bound while loading or saving. High disk utilisation or high CPU use alone does not prove the root cause; identify which process is active and compare the evidence with the workload.

For an on-premise AI document-processing service, ask which model will run, how much data it processes, how many users or documents arrive at peak times, what must remain in memory, and what latency or throughput the customer needs. More RAM may help when the active model and data exceed available working memory. A faster CPU may help when computation is the constraint. A faster SSD may help when loading model files or documents dominates. A GPU may matter when the workload is designed to use one. No single upgrade is a universal fix.

> **⚠ Common mistakes** — Common mistakes: calling storage slower RAM; assuming a cache holds everything recently used; treating RAM volatility as a defect; assuming a fixed RAM amount always causes slowness; confusing latency with bandwidth; and buying a faster CPU before diagnosing the bottleneck.

---

### Exercise

Create a ranked table comparing registers, cache, RAM and persistent storage by relative speed, typical capacity, cost per bit and power-off persistence. Then diagnose: (1) video export keeps one CPU core near full utilisation while memory use is modest and disk activity low; (2) several large applications make a laptop unresponsive while memory pressure is high and paging is active; (3) a project with thousands of small files opens slowly while disk activity is high and CPU use is low. For each, name a likely bottleneck and one alternative explanation to rule out.

> **Hint** — Treat the evidence as clues, not proof. For each scenario, state which resource appears constrained, what you would measure next, and one competing explanation. Capacity and speed trade-offs should be described qualitatively unless you have device-specific measurements.

> **Worked solution** — The normal teaching order is registers (fastest, tiniest), cache (very fast, small), RAM (larger working memory, volatile) and persistent storage (large, slower for ordinary access, retains data without power). Scenario 1 is likely CPU-bound; check whether the application is single-threaded or using hardware acceleration and whether the task is progressing. Scenario 2 is likely memory-bound; confirm which processes use memory and whether paging is sustained rather than assuming RAM capacity alone explains it. Scenario 3 is likely disk-bound; inspect the process, file access pattern, storage health and whether antivirus or network storage adds delay. Each diagnosis remains provisional until measured.

---

## Knowledge check

**Q1. Which memory tier is normally the smallest and closest to CPU instruction execution?**

   A. Persistent storage
   B. RAM
✓ C. Registers
   D. HDD

*Answer: C. Registers are tiny storage locations inside the CPU and hold values needed immediately.*

**Q2. What does a cache miss mean?**

   A. The requested data has been permanently deleted
✓ B. The requested copy is not in that cache, so the system must obtain it from a lower level
   C. The CPU has stopped executing instructions
   D. RAM has become persistent

*Answer: B. A cache miss is a normal event. It means the requested copy was not found in that cache; it does not mean the data has been lost.*

**Q3. A laptop slows sharply when many large applications are open; memory pressure is high and paging is active. Which bottleneck is most plausible?**

✓ A. Memory-bound
   B. CPU-bound in all cases
   C. Network-bound
   D. Display-bound

*Answer: A. High memory pressure with active paging is evidence consistent with a memory constraint. Process-level measurements and workload context are still needed.*
