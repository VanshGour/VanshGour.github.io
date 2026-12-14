export interface ProfileStat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  shortRole: string;
  role: string;
  stackLine: string;
  tagline: string;
  bio: string;
  approachNote: string;
  education: string;
  college: string;
  graduation: string;
  cgpa: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resume: string;
  languages: string[];
  stats: ProfileStat[];
}

export const profile: Profile = {
  name: "Vansh Gour",
  shortRole: "Agentic AI & Backend Engineer",
  role: "Agentic AI Engineer & Backend Systems Developer",
  stackLine: "Python · LLM Agents · FastAPI · WhatsApp Business API · Java · Spring Boot · PostgreSQL · Redis",
  tagline: "Building autonomous AI agents and low-latency backend systems.",
  bio: "Final-year B.Tech Data Science student at IPS Academy, Indore (Class of 2027, CGPA 7.95/10). I design and ship autonomous LLM workflows—like TaskSaathi, a Hindi/Hinglish WhatsApp task agent—alongside high-throughput backend systems in FastAPI, Spring Boot, PostgreSQL, and Redis.",
  approachNote: "Spec first—inputs, failure modes, and escalation rules—then iterate rapidly and test against messy real-world inputs before users touch it.",
  education: "B.Tech, Data Science",
  college: "IPS Academy, Indore",
  graduation: "2023 – Jun 2027",
  cgpa: "7.95 / 10",
  location: "Indore, M.P., India",
  availability: "Open to AI Engineering & Backend Roles (On-site Indore / Relocation)",
  email: "vanshgour52@gmail.com",
  phone: "+91 9575251165",
  github: "https://github.com/VanshGour",
  linkedin: "https://www.linkedin.com/in/vansh-gour-3632b0292/",
  leetcode: "https://leetcode.com/u/Vansh_Gour/",
  resume: "/Vansh_Gour_Resume.pdf",
  languages: ["English", "Hindi"],
  stats: [
    { value: "150+", label: "LeetCode Problems Solved" },
    { value: "3,000+", label: "req/s k6 Benchmark (<20ms p95)" },
    { value: "7.95/10", label: "B.Tech CGPA (Jun 2027)" },
    { value: "42 hrs", label: "Java & JVM Specialization" }
  ]
};
