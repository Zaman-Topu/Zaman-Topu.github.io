/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE CONTENT FILE
 *  Edit everything a visitor reads here. Components read from
 *  this file only. Sources for every fact: see /research.md.
 * ─────────────────────────────────────────────────────────────
 */

export type SectionId = 'home' | 'about' | 'work' | 'skills' | 'journey' | 'contact';

export const sections: { id: SectionId; label: string; world: string }[] = [
  { id: 'home', label: 'Home', world: 'ORIGIN' },
  { id: 'about', label: 'About', world: 'SUBJECT' },
  { id: 'work', label: 'Work', world: 'CASE FILES' },
  { id: 'skills', label: 'Skills', world: 'ARSENAL' },
  { id: 'journey', label: 'Journey', world: 'TIMELINE' },
  { id: 'contact', label: 'Contact', world: 'CHANNEL' },
];

export const profile = {
  name: 'Toufique Zaman Topu',
  shortName: 'Topu',
  monogram: 'TZT',
  role: 'Cybersecurity Researcher',
  eyebrow: 'Cybersecurity researcher · Bangladesh',
  headlineTop: 'I find what',
  headlineBottom: 'systems hide.',
  lead: 'Founder of Bug Mohol. I test web applications, build open-source security tools, and teach cybersecurity in Bengali.',
  status: 'SSC 2027 candidate · building the Bug Mohol Investigation Bureau',
  photo: './photo.jpg',
  photoAlt: 'Black-and-white side profile portrait of Toufique Zaman Topu wearing glasses',
  available: 'Open to security collaborations and responsible disclosures',
  location: 'Bangladesh',
};

export const about = {
  kicker: '// 01 — Subject',
  title: 'From curiosity to case files.',
  paragraphs: [
    'I am a student from Bangladesh with a focus on cybersecurity and information security. My daily driver is Arch Linux, and my playground is the command line.',
    'In August 2024 I founded Bug Mohol, a Bengali platform for cybersecurity, AI and technical guides. Under it I started the Bug Mohol Investigation Bureau (BIB), a research wing for digital forensics and vulnerability analysis.',
    'I also build the tools I miss: an OSINT command line kit, an automated IPTV aggregator, and this portfolio with its bilingual blog. I learn by breaking things in my own lab, then writing down how to fix them.',
  ],
  facts: [
    { label: 'Based in', value: 'Bangladesh (UTC+6)' },
    { label: 'Founder', value: 'Bug Mohol · since Aug 2024' },
    { label: 'Research wing', value: 'Bug Mohol Investigation Bureau' },
    { label: 'Currently', value: 'SSC 2027 candidate' },
    { label: 'Daily driver', value: 'Arch Linux · terminal' },
    { label: 'Writing', value: 'Bengali + English' },
  ],
};

export type Project = {
  id: string;
  caseNo: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  problem: string;
  did: string;
  result: string;
  stack: string[];
  link: string;
  linkLabel: string;
  repo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'bug-mohol',
    caseNo: 'CASE 01',
    name: 'Bug Mohol',
    tagline: 'A Bengali platform for cybersecurity, AI and practical tech guides.',
    category: 'Platform · Research',
    year: '2024 — now',
    problem:
      'Deep technical security knowledge is mostly written in English. Bengali learners had few places to read clear, current material on hacking, privacy and malware.',
    did: 'Founded Bug Mohol in August 2024. Built and run the site, write and edit guides, and started the Bug Mohol Investigation Bureau (BIB) for forensics and vulnerability research.',
    result:
      'A live platform at bugmohol.com with sections for cybersecurity, AI, web, Linux/cloud and tutorials, plus a research wing.',
    stack: ['WordPress', 'Editorial', 'OSINT', 'Research'],
    link: 'https://bugmohol.com',
    linkLabel: 'Visit bugmohol.com',
    featured: true,
  },
  {
    id: 'nexusosint',
    caseNo: 'CASE 02',
    name: 'NexusOSINT',
    tagline: 'A Python CLI that turns scattered public data into one dossier.',
    category: 'Open source · Tool',
    year: '2026',
    problem:
      'An investigator has to jump between many sites and tools for usernames, domains, IPs, emails and certificates. Results end up in notes that are hard to compare.',
    did: 'Built a Python 3.10+ command line toolkit with ~20 modules and a multi-module dossier workflow. Most checks need no API keys. It writes Markdown, JSON and text reports, and can draw an interactive HTML relationship graph.',
    result:
      'Runs on Linux, macOS, Windows and Termux. One command can gather a full dossier and save it as a report.',
    stack: ['Python', 'CLI', 'OSINT', 'DNS / TLS', 'Reports'],
    link: 'https://github.com/Zaman-Topu/Nexus-Osint',
    linkLabel: 'View repository',
    repo: 'https://github.com/Zaman-Topu/Nexus-Osint',
    featured: true,
  },
  {
    id: 'bug-tv',
    caseNo: 'CASE 03',
    name: 'BUG TV',
    tagline: 'An IPTV aggregator that fixes its own links every 48 hours.',
    category: 'Open source · Automation',
    year: '2026',
    problem:
      'Free IPTV playlists break fast. Links die, duplicates pile up, and nobody cleans the list by hand.',
    did: 'Built an automated GitHub Actions pipeline that pulls from 25+ IPTV repositories, removes duplicates, checks stream health and publishes a clean playlist. Added a web player and an Android TV app.',
    result: '33 stars and 6 forks on GitHub. Visitors can watch channels in the browser without extra apps.',
    stack: ['JavaScript', 'GitHub Actions', 'Web player', 'Android TV'],
    link: 'https://github.com/Zaman-Topu/Ip-tv-Collection',
    linkLabel: 'View repository',
    repo: 'https://github.com/Zaman-Topu/Ip-tv-Collection',
  },
  {
    id: 'portfolio',
    caseNo: 'CASE 04',
    name: 'Portfolio & Bilingual Blog',
    tagline: 'A static site where write-ups are readable in Bengali and English.',
    category: 'Web · Personal site',
    year: '2026',
    problem:
      'Security write-ups need a home that loads fast, ranks well, and does not force readers to pick one language.',
    did: 'Designed and built a static HTML/CSS/JS portfolio and blog with an English/Bengali toggle, category filters, search, SEO tags and per-post pages.',
    result:
      'Live at zaman-topu.is-a.dev with three published posts: a TryHackMe web write-up, a first bug bounty story and a Kali lab guide.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    link: 'https://zaman-topu.is-a.dev/',
    linkLabel: 'Open blog',
    repo: 'https://github.com/Zaman-Topu/Zaman-Topu.github.io',
  },
  {
    id: 'ssc-hub',
    caseNo: 'CASE 05',
    name: 'SSC-2027 Knowledge Hub',
    tagline: 'Open study notes for the SSC 2027 batch in Bangladesh.',
    category: 'Open source · Education',
    year: '2026',
    problem: 'Students in the SSC 2027 batch often share notes in private chats that get lost.',
    did: 'Created an open repository with folders for Bangla, English, Mathematics, ICT, Science and routine plans, plus a contribution guide.',
    result: 'A public library of Markdown and PDF notes that any student can read or add to.',
    stack: ['Markdown', 'PDF', 'GitHub'],
    link: 'https://github.com/Zaman-Topu/SSC-2027-Knowledge-Hub',
    linkLabel: 'View repository',
  },
  {
    id: 'osint-list',
    caseNo: 'CASE 06',
    name: 'Awesome-OSINT-List',
    tagline: 'A curated map of OSINT tools for researchers.',
    category: 'Open source · Resource',
    year: '2026',
    problem: 'OSINT tool lists are often long, outdated or sorted with no clear purpose.',
    did: 'Collected and grouped OSINT tools for information gathering, reverse search, red team and trust & safety work.',
    result: 'A single reference page for researchers and bug bounty hunters.',
    stack: ['OSINT', 'Research', 'Curation'],
    link: 'https://github.com/Zaman-Topu/Awesome-OSINT-List',
    linkLabel: 'View repository',
  },
];

export const skillGroups = [
  {
    name: 'Security toolkit',
    code: 'sec_arsenal',
    items: ['Burp Suite', 'Nmap', 'Metasploit', 'Wireshark', 'Nessus', 'Ghidra', 'Aircrack-ng', 'OWASP ZAP'],
  },
  {
    name: 'Languages & systems',
    code: 'core_stack',
    items: ['Python', 'Bash', 'JavaScript', 'HTML / CSS', 'Linux', 'Networking', 'OWASP Top 10', 'Cryptography'],
  },
  {
    name: 'Builds & operates',
    code: 'field_work',
    items: ['OSINT investigations', 'Technical writing', 'GitHub Actions', 'Static web apps', 'Termux', 'Forensics basics'],
  },
];

export const journey = [
  {
    year: '2024',
    date: 'Aug 2024',
    title: 'Founded Bug Mohol',
    text: 'Started a Bengali platform for cybersecurity and tech writing, and began publishing guides.',
  },
  {
    year: '2025',
    date: '2025',
    title: 'Tutorial desk and BIB',
    text: 'Published hands-on Bengali guides on Termux and networking, and started the Bug Mohol Investigation Bureau for forensics and vulnerability research.',
  },
  {
    year: '2026',
    date: 'Feb 2026',
    title: 'Portfolio and bilingual blog',
    text: 'Launched the personal portfolio and a blog with an English/Bengali reader toggle. Published CTF, bug bounty and lab guides.',
  },
  {
    year: '2026',
    date: 'Jun — Dec 2026',
    title: 'Open-source tooling',
    text: 'Released BUG TV, NexusOSINT, Awesome-OSINT-List and the SSC-2027 Knowledge Hub.',
  },
  {
    year: 'Now',
    date: 'Now',
    title: 'SSC 2027 and deeper research',
    text: 'Studying for SSC 2027 and building the Research wing of Bug Mohol.',
  },
];

export const channels = [
  { label: 'Email', value: 'topu7252@gmail.com', href: 'mailto:topu7252@gmail.com', note: 'Direct line' },
  { label: 'Telegram', value: '@anonymousnexus', href: 'https://t.me/anonymousnexus', note: 'Fastest reply' },
  { label: 'GitHub', value: 'github.com/Zaman-Topu', href: 'https://github.com/Zaman-Topu', note: 'Code and tools' },
  { label: 'LinkedIn', value: 'in/zaman-topu', href: 'https://www.linkedin.com/in/zaman-topu/', note: 'Professional profile' },
  { label: 'Bug Mohol', value: 'bugmohol.com', href: 'https://bugmohol.com', note: 'Platform and research' },
  { label: 'Facebook', value: 'zamantopu.official', href: 'https://www.facebook.com/zamantopu.official/', note: 'Updates' },
  { label: 'Instagram', value: 'zamantopu.official', href: 'https://www.instagram.com/zamantopu.official/', note: 'Updates' },
];

export const footerLinks = [
  { label: 'GitHub', href: 'https://github.com/Zaman-Topu' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zaman-topu/' },
  { label: 'Bug Mohol', href: 'https://bugmohol.com' },
  { label: 'TryHackMe', href: 'https://tryhackme.com/p/zamantopu' },
];
