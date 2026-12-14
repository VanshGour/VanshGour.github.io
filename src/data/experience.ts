export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  kind: "Leadership" | "Engineering" | "Certification";
  description: string;
  highlights: string[];
  tags: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "gdg-indore",
    role: "Web Developer",
    organization: "GDG On Campus Indore",
    location: "IPS Academy, Indore",
    period: "Campus Tech Community",
    kind: "Leadership",
    description:
      "Contributing web development and technical support for Google Developer Group On Campus initiatives, building event interfaces and collaborating with student engineers.",
    highlights: [
      "Built and maintained responsive web pages and event resources for campus developer sessions",
      "Collaborated with student developers across workshops, code jams, and technical community events"
    ],
    tags: ["React", "JavaScript", "Web Development", "Community"]
  },
  {
    id: "tedx-ipsa",
    role: "Logistics Head",
    organization: "TEDxIPSA Indore",
    location: "IPS Academy, Indore",
    period: "Campus Leadership",
    kind: "Leadership",
    description:
      "Led end-to-end operational logistics and cross-team coordination for the university TEDx conference, managing speaker schedules, stage execution, and on-ground teams.",
    highlights: [
      "Directed logistics planning, timeline execution, and vendor/venue coordination across student teams",
      "Managed speaker hospitality, stage readiness, and real-time issue resolution during live sessions"
    ],
    tags: ["Operations", "Team Leadership", "Execution", "Communication"]
  },
  {
    id: "java-specialization",
    role: "Java Software Engineering & OOP Specialization",
    organization: "42-Hour Intensive Certification",
    location: "Core Java & JVM",
    period: "Certified",
    kind: "Certification",
    description:
      "Completed a 42-hour technical specialization covering Core Java, Object-Oriented Programming architecture, multithreading, collections, exception handling, and JVM internals.",
    highlights: [
      "Applied multithreading, concurrency primitives, and OOP design patterns to backend systems",
      "Backed practical backend work including the Distributed URL Shortener and UPI Offline Mesh"
    ],
    tags: ["Core Java", "Multithreading", "JVM", "OOP"]
  }
];
