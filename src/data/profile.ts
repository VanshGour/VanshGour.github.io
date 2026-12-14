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
  shortRole: "Software Engineer",
  role: "Software Engineer | Java, Python, Spring Boot, FastAPI, React, PostgreSQL, Redis",
  stackLine: "Java · Python · Spring Boot · FastAPI · React · PostgreSQL · Redis",
  tagline: "Building high-throughput backend services and full-stack web applications.",
  bio: "Final-year B.Tech Data Science student at IPS Academy, Indore (graduating Jun 2027, CGPA 7.95/10) seeking a Software Engineer role. I build high-throughput backend services in Java (Spring Boot, Redis) and full-stack web applications in Python (FastAPI, React, PostgreSQL).",
  approachNote: "Strong foundations in REST APIs, distributed caching, relational databases, and Data Structures & Algorithms (150+ LeetCode problems solved).",
  education: "B.Tech, Data Science",
  college: "IPS Academy, Indore",
  graduation: "2023 – Jun 2027",
  cgpa: "7.95 / 10",
  location: "Indore, M.P., India",
  availability: "Seeking Software Engineer Roles (Graduating Jun 2027)",
  email: "vanshgour52@gmail.com",
  phone: "+91 9575251165",
  github: "https://github.com/VanshGour",
  linkedin: "https://www.linkedin.com/in/vansh-gour-3632b0292/",
  leetcode: "https://leetcode.com/u/Vansh_Gour/",
  resume: "/Vansh_Gour_Resume.pdf",
  languages: ["English", "Hindi"],
  stats: [
    { value: "150+", label: "LeetCode Problems Solved" },
    { value: "<20ms", label: "p95 Redirect Latency (Redis Cache)" },
    { value: "7.95/10", label: "B.Tech CGPA (Jun 2027)" },
    { value: "42 hrs", label: "Java & JVM Specialization" }
  ]
};
