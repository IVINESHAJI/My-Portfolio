export const PROFILE = {
  name: 'Ivine Shaji Kakkanat',
  shortName: 'Ivine Shaji',
  role: 'Information Security Administrator',
  company: 'Alshaya Outsourcing Company India Pvt. Ltd',
  location: 'Bangalore, Karnataka, India',
  email: 'ivineshaji123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ivine-shaji-kakkanat-88bb06251/',
  linkedinHandle: 'linkedin.com/in/ivine-shaji-kakkanat-88bb06251',
  github: 'https://github.com/IVINESHAJI',
  githubHandle: 'github.com/IVINESHAJI',
  resumePdfUrl: '/assets/aistudio/InfoSec_Resume_52e920cb.pdf',
  headline: 'Securing Cloud Infrastructure & AI Systems.',
  summary:
    'Information Security Administrator and CS graduate specializing in cloud security posture management, data governance, offensive AI security, AI automation, red teaming, and security architecture reviews. Certified in eJPT, MCRTA, and Google Cybersecurity, with hands-on expertise in Microsoft Defender for Cloud, Orca Security, Microsoft Purview, adversarial AI testing (Promptfoo, Azure PyRIT, AgentHound, RAG & MCP Security), and VAPT, backed by a strong grasp of AI/LLM architectures, AI building lifecycles, cryptography, Linux, and Python.',
  languages: ['English', 'Hindi', 'Malayalam'],
};

export const HERO_PRACTICES = [
  {
    id: 'cloud-cspm',
    title: 'Cloud Security & Governance',
    summary:
      'Continuous cloud posture remediation across Defender for Cloud & Orca Security alongside DLP and data classification enforcement in Microsoft Purview.',
    tools: ['Microsoft Defender for Cloud', 'Orca Security', 'Microsoft Purview', 'CSPM'],
  },
  {
    id: 'offensive-ai',
    title: 'Offensive AI & Red Teaming',
    summary:
      'Adversarial AI testing, LLM red teaming, RAG & MCP security assessments, and Web Application VAPT against production workflows.',
    tools: ['Promptfoo', 'Azure PyRIT', 'AgentHound', 'RAG & MCP Security'],
  },
  {
    id: 'architecture',
    title: 'Security Architecture Reviews',
    summary:
      'Leading security-by-design reviews and STRIDE threat modeling across web applications, cloud deployments, and AI/LLM pipelines.',
    tools: ['STRIDE Threat Modeling', 'Security-by-Design', 'OWASP Top 10', 'VAPT'],
  },
  {
    id: 'ai-automation',
    title: 'AI Security Automation',
    summary:
      'Designing agentic and automated workflows to accelerate security assessments, finding triage, and remediation validation across cloud and AI environments.',
    tools: ['Agentic Workflows', 'Python', 'FastAPI', 'Automated Triage'],
  },
];

export const KEY_CREDENTIALS = [
  {
    label: 'Current Role',
    value: 'InfoSec Administrator',
    detail: 'Alshaya · Bangalore, India',
  },
  {
    label: 'Certifications',
    value: 'eJPT · MCRTA',
    detail: 'Plus Google Cybersecurity',
  },
  {
    label: 'B.Tech CSE',
    value: '8.83 CGPA',
    detail: 'VIT Vellore · 2022 – 2026',
  },
  {
    label: 'Core Focus',
    value: 'Cloud & Offensive AI',
    detail: 'CSPM · Red Teaming · STRIDE',
  },
];

export const MARQUEE_ITEMS = [
  'Cloud Security Posture Management',
  'Offensive AI Red Teaming',
  'Security Architecture Reviews',
  'STRIDE Threat Modeling',
  'RAG & MCP Security',
  'Microsoft Purview Data Governance',
  'AI Automation Workflows',
  'Web Application VAPT',
];

export const EXPERIENCE = [
  {
    id: 'infosec-admin',
    role: 'Information Security Administrator',
    company: 'Alshaya Outsourcing Company India Pvt. Ltd',
    period: 'Jul 1st, 2026 – Present',
    location: 'Bangalore, India',
    type: 'Full-Time',
    overview:
      'Leading cloud posture remediation, data governance enforcement, security architecture reviews, adversarial AI testing, and AI-driven security automation across enterprise cloud and AI environments.',
    pillars: [
      {
        id: 'cloud-governance',
        title: 'Cloud Security & Governance',
        description:
          'Remediate cloud misconfigurations via Microsoft Defender for Cloud & Orca Security, and enforce DLP/classification policies using Microsoft Purview.',
        tools: ['Microsoft Defender for Cloud', 'Orca Security', 'Microsoft Purview', 'DLP', 'CSPM'],
      },
      {
        id: 'architecture-review',
        title: 'Security Architecture Review',
        description:
          'Lead Security Architecture Reviews for applications, cloud deployments, and AI/LLM workflows to enforce security-by-design and STRIDE threat modeling.',
        tools: ['STRIDE Threat Modeling', 'Security-by-Design', 'Cloud Architecture', 'AI/LLM Workflows'],
      },
      {
        id: 'offensive-ai-rt',
        title: 'Offensive AI & Red Teaming',
        description:
          'Execute Red Teaming, adversarial AI testing (Promptfoo, Azure PyRIT, AgentHound), RAG & MCP Security assessments, and Web Application VAPT.',
        tools: ['Promptfoo', 'Azure PyRIT', 'AgentHound', 'RAG Security', 'MCP Security', 'Web App VAPT'],
      },
      {
        id: 'ai-automation-rem',
        title: 'AI Automation & Remediation',
        description:
          'Build AI automation workflows to streamline security assessments, finding triage, and remediation validation across cloud and AI environments.',
        tools: ['AI Automation', 'Agentic Workflows', 'Finding Triage', 'Remediation Validation'],
      },
    ],
  },
  {
    id: 'infosec-intern',
    role: 'Information Security Intern',
    company: 'Alshaya Outsourcing Company India Pvt. Ltd',
    period: 'Jan 5th, 2026 – Jun 2026',
    location: 'Bangalore, India',
    type: 'Internship',
    overview:
      'Supported offensive web security assessments, early-stage architecture reviews, and developer remediation workflows ahead of transitioning into the full-time Administrator role.',
    pillars: [
      {
        id: 'intern-vapt',
        title: 'Web Application VAPT & Architecture Support',
        description:
          'Conducted Web Application Security Testing and VAPT, assisted in early-stage Security Architecture Reviews, and delivered remediation guidance to engineering teams.',
        tools: ['Web App Security', 'VAPT', 'OWASP Top 10', 'Burp Suite', 'Remediation Guidance'],
      },
    ],
  },
];

export const SKILL_DOMAINS = [
  {
    id: 'offensive-ai',
    category: 'Offensive AI & AI Automation',
    shortLabel: 'Offensive AI',
    description: 'Adversarial evaluation of LLM applications, RAG pipelines, MCP toolchains, and security automation agents.',
    items: [
      'Offensive AI Security',
      'AI Automation & Agentic Workflows',
      'Promptfoo',
      'Azure PyRIT',
      'AgentHound',
      'RAG Security',
      'MCP Security',
      'LLM Red Teaming',
      'AI/LLM Architecture & Building Lifecycle',
    ],
  },
  {
    id: 'cloud-governance',
    category: 'Cloud & Data Governance',
    shortLabel: 'Cloud & Governance',
    description: 'Enterprise CNAPP, cloud posture management, sensitivity classification, and data loss prevention.',
    items: [
      'Microsoft Defender for Cloud',
      'Orca Security (Cloud Security / CNAPP)',
      'Data Governance (Microsoft Purview)',
      'CSPM',
    ],
  },
  {
    id: 'offensive-sec',
    category: 'Offensive Sec & Architecture',
    shortLabel: 'Offensive Sec',
    description: 'End-to-end threat modeling, penetration testing, reverse engineering, and architectural assurance.',
    items: [
      'Red Teaming',
      'Security Architecture Review',
      'VAPT',
      'Web App Security (OWASP Top 10)',
      'Threat Modeling (STRIDE)',
      'Network Security',
      'Reverse Engineering',
      'Malware Analysis',
    ],
  },
  {
    id: 'tooling',
    category: 'Security Tooling',
    shortLabel: 'Tooling',
    description: 'Production security platforms and hands-on offensive assessment suites.',
    items: [
      'Microsoft Defender for Cloud',
      'Orca Security',
      'Microsoft Purview',
      'Promptfoo',
      'Azure PyRIT',
      'AgentHound',
      'Burp Suite',
      'Nmap',
    ],
  },
  {
    id: 'labs',
    category: 'Security Labs & CTFs',
    shortLabel: 'Labs & CTFs',
    description: 'Continuous offensive practice across web exploitation, Active Directory, and vulnerability assessment.',
    items: [
      'TryHackMe',
      'Hack The Box',
      'picoCTF',
      'Web Exploitation',
      'Active Directory',
      'Vulnerability Assessment',
    ],
  },
  {
    id: 'programming',
    category: 'Programming & Web',
    shortLabel: 'Engineering',
    description: 'Systems programming, high-throughput Python backends, authentication standards, and frontend engineering.',
    items: [
      'Python',
      'C',
      'C++',
      'Bash',
      'Java',
      'FastAPI',
      'WebSockets',
      'REST APIs',
      'JWT',
      'OAuth',
      'SQL',
      'MongoDB',
      'HTML',
      'CSS',
      'JavaScript',
      'React',
    ],
  },
  {
    id: 'infra',
    category: 'Containers, OS & Networking',
    shortLabel: 'OS & Networking',
    description: 'Containerized deployments, security-focused Linux environments, and core network protocol fluency.',
    items: ['Docker', 'Linux (Kali, Ubuntu)', 'Windows', 'OSI Model', 'TCP/IP', 'DNS'],
  },
];

export const PROJECTS = [
  {
    id: 'e2ee-messenger',
    title: 'End-to-End Encrypted Messenger',
    subtitle: 'Multithreaded E2EE Client-Server',
    category: 'Security & Systems',
    featured: true,
    hasInteractiveLab: true,
    labType: 'crypto',
    labLabel: 'Launch Cryptography Lab',
    stack: ['Python', 'Cryptography', 'Sockets', 'X25519', 'AES-GCM', 'HKDF'],
    shortDescription:
      'Built a terminal-based real-time E2EE messaging system using X25519 key exchange, AES-GCM authenticated encryption, and HKDF key derivation for perfect forward secrecy and MITM/replay protection.',
    architectureNotes: [
      'Ephemeral X25519 Elliptic-Curve Diffie-Hellman handshake establishes unique per-session shared secrets with perfect forward secrecy.',
      'HKDF-SHA256 derives directional session keys from the shared secret and handshake transcript context.',
      'Every message frame is encrypted with AES-256-GCM using strict monotonic nonces and associated data, rejecting tampering or replay attempts immediately.',
      'Multithreaded TCP socket architecture isolates concurrent peer I/O from terminal rendering without blocking key renegotiation.',
    ],
    githubUrl: 'https://github.com/IVINESHAJI/Encrypted-Messenger',
  },
  {
    id: 'crypto-matching-engine',
    title: 'Cryptocurrency Matching Engine',
    subtitle: 'Real-Time Order Book Engine',
    category: 'Security & Systems',
    featured: true,
    hasInteractiveLab: true,
    labType: 'orderbook',
    labLabel: 'Launch Order Book Lab',
    stack: ['Python', 'FastAPI', 'WebSockets', 'REST APIs', 'REG NMS'],
    shortDescription:
      'Implemented MARKET, LIMIT, IOC, and FOK order matching with deterministic price-time priority, REST APIs, and live WebSocket order book streams.',
    architectureNotes: [
      'Deterministic price-time priority matching loop executes incoming MARKET, LIMIT, Immediate-Or-Cancel (IOC), and Fill-Or-Kill (FOK) instructions.',
      'Atomic liquidity pre-checks enforce strict FOK semantics so under-filled FOK orders roll back cleanly without mutating resting levels.',
      'FastAPI endpoints expose order submission and book snapshots alongside low-latency WebSocket streams broadcasting incremental trade and depth events.',
      'Structured execution logs preserve deterministic replayability for post-trade auditing and regulatory verification.',
    ],
    githubUrl: 'https://github.com/IVINESHAJI/Cryptocurrency-Matching-Engine',
  },
  {
    id: 'web-scrapper-api',
    title: 'Simple Web Scrapper API',
    subtitle: 'Asynchronous Extraction Service',
    category: 'Web & Data',
    featured: false,
    hasInteractiveLab: false,
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'REST APIs'],
    shortDescription:
      'A lightweight asynchronous web scraping API built with FastAPI and SQLAlchemy that accepts target URLs, processes extraction jobs asynchronously, and persists structured results in SQLite.',
    architectureNotes: [
      'FastAPI asynchronous route handlers decouple client request acceptance from outbound HTTP fetch latency.',
      'SQLAlchemy ORM models normalize extracted payloads into SQLite with clean query endpoints.',
      'Designed with modular parser stages for predictable error handling and extensible target schemas.',
    ],
    githubUrl: 'https://github.com/IVINESHAJI/Simple-Web-Scrapper-API',
  },
  {
    id: 'urbansafe',
    title: 'UrbanSafe',
    subtitle: 'Regional Crime & Safety Analytics',
    category: 'Web & Data',
    featured: false,
    hasInteractiveLab: false,
    stack: ['React', 'Vite', 'Data Visualization', 'Google Looker Studio'],
    shortDescription:
      'Interactive web platform built with React and Vite to surface regional crime rates, comparative trends, and safety insights across Indian states through structured visual dashboards.',
    architectureNotes: [
      'React and Vite frontend delivering responsive exploration of state-level safety datasets.',
      'Integrated Google Looker Studio analytical views for comparative regional trend inspection.',
      'Focused on clear presentation of public safety metrics for quick geographic lookup.',
    ],
    githubUrl: 'https://github.com/IVINESHAJI/UrbanSafe',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Vellore Institute of Technology, Vellore, TN',
    metric: 'CGPA: 8.83',
    period: '2022 – 2026',
  },
  {
    degree: 'Higher Secondary (PCMC)',
    institution: 'Chavara Public School, Pala, Kerala',
    metric: '94.6%',
    period: '2020 – 2022',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'eJPT — Junior Penetration Tester',
    issuer: 'INE eLearnSecurity',
    focus: 'Practical network & web penetration testing, host auditing, and exploitation.',
  },
  {
    name: 'MCRTA — Multi-Cloud Red Team Analyst',
    issuer: 'CyberWarfare Labs',
    focus: 'Multi-cloud offensive operations, IAM abuse paths, and cloud infrastructure red teaming.',
  },
  {
    name: 'Google Cybersecurity Certificate',
    issuer: 'Coursera',
    focus: 'Security operations, network defense, Linux/SQL foundations, and incident response.',
  },
];

export const SECURITY_LABS = [
  {
    platform: 'TryHackMe',
    focus: 'Web Exploitation · Active Directory · Vulnerability Assessment',
    detail: 'Hands-on offensive and defensive rooms spanning privilege escalation and cloud security fundamentals.',
  },
  {
    platform: 'Hack The Box',
    focus: 'Penetration Testing · Reverse Engineering · Lateral Movement',
    detail: 'Realistic machine assessments reinforcing end-to-end reconnaissance, exploitation, and reporting.',
  },
  {
    platform: 'picoCTF',
    focus: 'Cryptography · Binary & Web Exploitation · Forensics',
    detail: 'Competitive problem-solving sharpening low-level analysis and cryptographic protocol reasoning.',
  },
];
