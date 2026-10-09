// ──────────────────────────────────────────────
// UPDATE THIS FILE WITH YOUR REAL INFORMATION
// ──────────────────────────────────────────────

export const personalInfo = {
  name: "Chukwuma Miracle",
  title: "Web Developer, Smart Contract Developer & Video Content Creator",
  tagline:
    "I don't just talk about building. I ship code, deploy contracts, and share every step.",
  about: [
    "I'm a smart contract and web developer, and most of what I build lives on Starknet.",
    "I like taking an idea all the way from the contract to the screen people actually click on.",
    "My favourite so far is MarketZap, a prediction market that won a Starknet hackathon.",
    "I also make videos that help people who are just getting into smart contracts.",
    "Outside of building, I'm a Starknet Arctic Wolf and I volunteer at events like Devconnect Argentina and Web3 Lagos.",
  ],
  github: "https://github.com/onlyoneAlexia",
  linkedin: "#",       // ← Update with your LinkedIn URL
  twitter: "https://x.com/onlyonealexia",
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

// ─── Education ───

export const education = {
  institution: "",   // ← Add your university name
  degree: "B.Sc. Surveying and Geoinformatics",
  details: [] as string[],   // e.g. "2016 – 2021", "Second Class Upper"
}

export interface Certification {
  name: string
  issuer: string
  date?: string
}

export const certifications: Certification[] = [
  { name: "Blockchain Developer Bootcamp", issuer: "Web3Bridge" },
  { name: "Web3 Education Program, Cohort 13", issuer: "SheFi" },
]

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
    title: "Leonida Evidence Room",
    description:
      "A GTA VI-inspired evidence-doctoring game made for the Build with React Image Editor Challenge. The crew pulled five jobs across Leonida and the cops have every one on tape. You get a photo lab built on Unlayer's image editor and a countdown to doctor each CCTV still before forensics runs. Built in 2026.",
    tech: ["React", "Vite", "Unlayer Image Editor", "JavaScript"],
    liveUrl: "https://leonida-evidence.vercel.app",
    githubUrl: "https://github.com/onlyoneAlexia/leonida-evidence",
  },
  {
    id: 4,
    title: "Beach Chop Spinner",
    description:
      "A potluck spinner for a beach get-together. Guests spin for a name, then spin for the food, and whatever lands leaves the wheel so nobody brings the same dish. Picks are stored in Redis with atomic claims, so two phones spinning at once can't land on the same item. Built in 2026.",
    tech: ["JavaScript", "Vercel Functions", "Redis"],
    liveUrl: "https://beach-chop-spinner.vercel.app",
    githubUrl: "https://github.com/onlyoneAlexia/beach-chop-spinner",
  },
  {
    id: 5,
    title: "TipJar",
    description:
      "A minimal on-chain tip jar on Base Sepolia. Drop ETH with a short message, and the sender, amount, message, and timestamp are stored on-chain and streamed back live. No backend, no database, no signup. Built in 2026.",
    tech: ["Solidity", "Foundry", "Base", "React", "wagmi"],
    liveUrl: "https://tipjar-azure.vercel.app",
    githubUrl: "https://github.com/onlyoneAlexia/tipjar",
  },
  {
    id: 6,
    title: "More on GitHub",
    description:
      "20+ open-source repos and experiments from 2025 to 2026, across Starknet, smart contracts, and frontend builds. Browse the full collection.",
    tech: ["2025", "2026", "Open Source"],
    githubUrl: "https://github.com/onlyoneAlexia",
  },
]

// ─── Proofs ───

export interface Proof {
  project: string
  achievement: string
  year: string
  proofUrl?: string   // link to the post/announcement; card hides "view proof" without it
  logo?: string       // image in /public/proofs; falls back to the project's initial
}

export const proofs: Proof[] = [
  {
    project: "MarketZap",
    achievement: "Winner, Starknet hackathon",
    year: "2026",
    logo: "/proofs/marketzap.png",
    // proofUrl: "",   // ← Paste the link to your win post on X
  },
  {
    project: "ArmorCodex",
    achievement: "ArmorIQ Video Contest",
    year: "2026",
    proofUrl: "https://x.com/onlyonealexia/status/2104918066458919046",
    logo: "/proofs/armoriq.png",
  },
]

// Content and videos now live in src/components/ContentFeed.tsx
