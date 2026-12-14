export interface EducationItem {
  id: string;
  degree: string;
  major?: string;
  institute: string;
  location: string;
  period: string;
  score: string;
  coursework?: string[];
}

export const educationList: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech, Data Science",
    institute: "IPS Academy, Indore",
    location: "Indore, M.P., India",
    period: "2023 – Jun 2027",
    score: "CGPA 7.95 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Software Engineering",
      "Computer Networks"
    ]
  },
  {
    id: "hssc",
    degree: "Higher Secondary School Certificate (PCM)",
    institute: "St. Mary's Co-Ed School",
    location: "India",
    period: "2021 – 2023",
    score: "Physics, Chemistry & Mathematics"
  }
];
