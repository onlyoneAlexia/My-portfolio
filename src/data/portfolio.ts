// ──────────────────────────────────────────────
// UPDATE THIS FILE WITH YOUR REAL INFORMATION
// ──────────────────────────────────────────────

export const personalInfo = {
  name: "Chukwuma Miracle",
  title: "Web Developer, Smart Contract Developer & Video Content Creator",
  tagline:
    "I don't just talk about building. I ship code, deploy contracts, and share every step.",
  about: [
    "I'm a smart contract and web developer who also creates video content around building in Web3. I focus on building on Starknet and making smart contract development easier to understand for people who are just getting started. My goal is to keep shipping real projects and sharing what I learn along the way.",
    "Most recently I built MarketZap, the first prediction market on Starknet, with gasless transactions, social logins, and markets that preserve privacy using Poseidon hash commitment. It won a Starknet hackathon. I also built KiroCred, a tool for issuing verifiable digital certificates and badges.",
    "Along the way I've deployed smart contracts on Lisk, Sepolia, and Starknet, and I write and record about everything I learn. I'm a Starknet Arctic Wolf, a Web3Bridge graduate, and a SheFi Cohort 13 alumna.",
    "I've also volunteered at Devconnect Argentina and Web3 Lagos, where I help support the developer community in person.",
  ],
  github: "https://github.com/onlyoneAlexia",
  linkedin: "#",       // ← Update with your LinkedIn URL
  twitter: "https://x.com/Moon_strk",
  medium: "https://medium.com/@AlexiaChukwuma",
  threads: "#",        // ← Update with your Threads URL
  email: "amoonstrk@gmail.com",
}

export type SocialPlatform = "github" | "linkedin" | "x" | "medium" | "threads"

export interface SocialLink {
  platform: SocialPlatform
  label: string
  href: string
  showInHero?: boolean
}

const isConfiguredLink = (href: string) => {
  const normalizedHref = href.trim()
  return normalizedHref !== "" && normalizedHref !== "#"
}

const rawSocialLinks: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: personalInfo.github,
    showInHero: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: personalInfo.linkedin,
  },
  {
    platform: "x",
    label: "X / Twitter",
    href: personalInfo.twitter,
    showInHero: true,
  },
  {
    platform: "medium",
    label: "Medium",
    href: personalInfo.medium,
    showInHero: true,
  },
  {
    platform: "threads",
    label: "Threads",
    href: personalInfo.threads,
    showInHero: true,
  },
]

export const socialLinks = rawSocialLinks.filter((link) =>
  isConfiguredLink(link.href),
)

export const heroSocialLinks = socialLinks.filter((link) => link.showInHero)

// ─── Skills ───

export interface Skill {
  name: string
  category: "Frontend" | "Blockchain" | "Design" | "Tools"
}

export const skills: Skill[] = [
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Solidity", category: "Blockchain" },
  { name: "Smart Contracts", category: "Blockchain" },
  { name: "Hardhat", category: "Blockchain" },
  { name: "Ethers.js", category: "Blockchain" },
  { name: "Cairo", category: "Blockchain" },
  { name: "Starknet", category: "Blockchain" },
  { name: "ERC-20 / ERC-721", category: "Blockchain" },
  { name: "Lisk / Sepolia", category: "Blockchain" },
  { name: "UI/UX Design", category: "Design" },
  { name: "Figma", category: "Design" },
  { name: "Video Content Creation", category: "Tools" },
  { name: "Technical Writing", category: "Tools" },
  { name: "Git & GitHub", category: "Tools" },
]

// ─── Projects ───

export interface Project {
  id: number
  title: string
  description: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MarketZap, Hackathon Winner",
    description:
      "The first prediction market on Starknet. Supports gasless transactions, social logins, and markets that preserve privacy using Poseidon hash commitment. Won a Starknet hackathon. Built from smart contracts to frontend, shipped to production. (2026)",
    tech: ["Starknet", "Cairo", "TypeScript", "React"],
    liveUrl: "https://marketzap.app",
    githubUrl: "https://github.com/onlyoneAlexia/market-zap",
  },
  {
    id: 2,
    title: "KiroCred",
    description:
      "Issue digital certificates and badges that are secure, verifiable, and permanent. Organizations, schools, and communities create credentials, participants claim them via QR codes, and anyone can verify authenticity instantly, with no manual checks, no fraud, and no lost achievements. Built in 2026.",
    tech: ["Starknet", "Credentials", "TypeScript"],
    githubUrl: "https://github.com/onlyoneAlexia/Kirocred",
  },
  {
    id: 3,
    title: "More on GitHub",
    description:
      "20+ open-source repos and experiments from 2025 to 2026, across Starknet, smart contracts, and frontend builds. Browse the full collection.",
    tech: ["2025", "2026", "Open Source"],
    githubUrl: "https://github.com/onlyoneAlexia",
  },
]

// Content and videos now live in src/components/ContentFeed.tsx
