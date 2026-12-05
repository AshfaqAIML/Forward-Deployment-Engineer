# FDE Master Curriculum v1.0 - Schools A and B (source-of-truth + audit corrections)
# Corrections applied: 9.1 (A2 IDs), E-08 (A1-C02 rename), E-07 (B1-M01 lesson rename),
# C-01 (unified ID convention), C-15 boundary notes (D-05).

SCHOOLS = [
{
 "letter": "A",
 "title": "Introduction to Forward Deployed Engineering",
 "stage": "Orientation",
 "objective": "Understand the FDE profession, its responsibilities, its relationship with software engineering and AI engineering, and the complete customer-to-production delivery process.",
 "project": {
   "name": "Final School A project",
   "brief": "Analyze a fictional retail business, identify one operational problem, propose a technical solution, and prepare a basic solution design.",
   "rubric": ["Problem evidence (a real, described operational problem)", "Solution fit (addresses the stated problem)", "Clarity of the solution design", "Feasibility with entry-level skills", "Presentation quality"],
 },
 "courses": [
   ("A1", "Foundations of Forward Deployed Engineering", "None (programme entry)", [
     ("Understanding FDE", [
       ("Introduction to FDE", ["What Is a Forward Deployed Engineer?", "FDE vs Software Engineer", "FDE vs AI Engineer"]),
       ("Origins and Evolution of the FDE Role", ["Origins and Evolution of the FDE Role (citing documented sources)", "The Modern FDE Landscape"]),
     ]),
     ("FDE Responsibilities", [
       ("Core Responsibilities", ["Customer Discovery", "Requirements Gathering", "Technical Implementation", "System Integration"]),
       ("The FDE Working Environment", ["Deployment and Maintenance", "Collaboration with Product and Research Teams"]),
     ]),
     ("The Engineering Lifecycle", [
       ("From Problem to Solution", ["Understanding Business Problems", "Technical Feasibility", "Proof of Concept"]),
       ("From Prototype to Production", ["Minimum Viable Product", "Production Readiness", "Customer Adoption and Handover"]),
     ], "Boundary (D-05): this module teaches the customer engagement lifecycle. The engineering process lifecycle is taught in D3-M01; the production incident lifecycle in N3-M04."),
     ("FDE Career Foundations", [
       ("Skills and Competencies", ["Technical Skills", "Problem-Solving Skills", "Communication Skills"]),
       ("Career Development", ["FDE Career Paths", "Entry-Level Expectations", "Building an FDE Learning Roadmap"]),
     ]),
   ]),
   ("A2", "Computational Thinking and Engineering Problem-Solving", "A1", [
     ("Logical Thinking", [
       ("Logical Reasoning", ["Statements and Conclusions", "Patterns and Relationships"]),
       ("Breaking Down Problems", ["Decomposition", "Abstraction", "Step-by-Step Reasoning"]),
     ]),
     ("Computational Thinking", [
       ("Algorithms", ["What Is an Algorithm?", "Inputs and Outputs"]),
       ("Representing Solutions", ["Pseudocode", "Flowcharts", "Decision Trees", "Designing a Simple Solution"]),
     ]),
     ("Practical Problem-Solving", [
       ("Debugging Logic", ["Identifying Problems", "Root Cause Analysis"]),
       ("Engineering Decisions", ["Constraints", "Trade-offs", "Testing Assumptions"]),
     ], "Boundary (D-05): this module finds faults in logic. Business-process root cause analysis is taught in O1-M03; production incident investigation in N3-M04."),
   ]),
 ],
},
{
 "letter": "B",
 "title": "Computer Science and Computing Foundations",
 "stage": "Beginner",
 "objective": "Develop the computing knowledge required to understand how software, operating systems, networks, and applications work.",
 "project": {
   "name": "Final School B project",
   "brief": "Explain how a browser communicates with a web server and diagnose a simulated connectivity problem.",
   "rubric": ["Correct explanation of the browser-server journey", "Systematic use of diagnostic tools", "Correct identification of the fault", "Clear written diagnosis", "Sensible remediation steps"],
 },
 "courses": [
   ("B1", "Computer Systems and Operating System Fundamentals", "None", [
     ("Computer Fundamentals", [
       ("Computer Architecture", ["CPU and Processing", "Memory vs Storage: RAM, Disks and Why the Difference Matters", "Input and Output Devices"]),
       ("Data Representation", ["Binary Numbers", "Bits and Bytes", "File Sizes and Data Units"]),
     ]),
     ("Operating Systems", [
       ("Introduction to Operating Systems", ["What Is an Operating System?", "Processes and Threads"]),
       ("OS Components", ["Memory Management", "File Systems", "Users and Permissions", "System Resources"]),
     ]),
     ("Files and Applications", [
       ("File Management", ["Files and Directories", "File Extensions"]),
       ("Software Installation", ["Environment Variables", "Applications and Dependencies", "Package Installation", "Software Updates"]),
     ]),
   ]),
   ("B2", "Networking and Internet Fundamentals", "B1", [
     ("Networking Foundations", [
       ("Network Concepts", ["What Is a Computer Network?", "LAN and WAN", "Client and Server"]),
       ("Network Architecture", ["IP Addresses", "MAC Addresses", "DNS"]),
     ]),
     ("Internet Communication", [
       ("Internet Protocols", ["TCP and UDP", "HTTP and HTTPS", "Ports"]),
       ("Web Communication", ["Requests and Responses", "Cookies and Sessions", "TLS Basics"]),
     ]),
     ("Network Troubleshooting", [
       ("Network Diagnostics", ["Testing Connectivity with Ping", "Tracing Network Paths with Traceroute", "Resolving Names with nslookup"]),
       ("Network Security Basics", ["Diagnosing Network Failures", "Firewalls", "Basic Network Troubleshooting"]),
     ]),
   ]),
 ],
},
]
