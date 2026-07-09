import type { ContentItem, Department, Stat } from "@/types/content";

export const departments: Department[] = [
  {
    id: "cse",
    name: "Computer Science & Engineering",
    slug: "computer-science-engineering",
    description:
      "Programs and research in software systems, artificial intelligence, data engineering and computing foundations.",
    vision: "To be a center of excellence in computing education and innovation.",
    mission:
      "Prepare students with strong fundamentals, ethical practice, and industry-ready problem solving.",
    hod: "Department HOD",
    intake: 180,
    programmes: ["B.E. CSE", "M.Tech CSE"]
  },
  {
    id: "cse-aiml",
    name: "CSE - Artificial Intelligence & Machine Learning",
    slug: "cse-artificial-intelligence-machine-learning",
    description:
      "An emerging undergraduate program focused on intelligent systems, data science and applied machine learning.",
    vision: "Advance human-centered AI education for responsible technology.",
    mission: "Build depth in AI methods, software engineering and domain application.",
    intake: 60,
    programmes: ["B.E. CSE AI & ML"]
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    slug: "electronics-communication-engineering",
    description:
      "Teaching and research across embedded systems, VLSI, communications, signal processing and electronics.",
    vision: "Create engineers who connect electronics innovation with societal needs.",
    mission: "Develop strong design skills through laboratories, projects and industry exposure.",
    intake: 120,
    programmes: ["B.E. ECE", "M.E. ES & VLSI"]
  },
  {
    id: "eee",
    name: "Electrical & Electronics Engineering",
    slug: "electrical-electronics-engineering",
    description:
      "Power systems, power electronics, electrical machines, renewable energy and control systems.",
    vision: "Lead in sustainable electrical engineering education.",
    mission: "Train graduates for modern power, automation and energy industries.",
    intake: 60,
    programmes: ["B.E. EEE", "M.E. PS & PE"]
  },
  {
    id: "mech",
    name: "Mechanical Engineering",
    slug: "mechanical-engineering",
    description:
      "Mechanical design, manufacturing, automation, thermal sciences and advanced materials.",
    vision: "Build practical engineers with design thinking and manufacturing competence.",
    mission: "Blend fundamentals, workshops, labs and industry projects.",
    intake: 60,
    programmes: ["B.E. Mechanical", "M.E. ADM"]
  },
  {
    id: "civil",
    name: "Civil Engineering",
    slug: "civil-engineering",
    description:
      "Structural engineering, transportation, water resources, geotechnical and sustainable infrastructure.",
    vision: "Contribute to resilient infrastructure and responsible urban development.",
    mission: "Educate civil engineers with technical depth and civic responsibility.",
    intake: 60,
    programmes: ["B.E. Civil"]
  },
  {
    id: "it",
    name: "Information Technology",
    slug: "information-technology",
    description:
      "Information systems, application development, networks, cybersecurity and cloud-ready computing.",
    vision: "Enable information technology graduates for a connected digital economy.",
    mission: "Teach dependable software, systems integration and lifelong learning.",
    intake: 120,
    programmes: ["B.E. IT"]
  }
];

export const stats: Stat[] = [
  { label: "UG Intake", value: "780", detail: "Across seven undergraduate programmes" },
  { label: "PG Intake", value: "48", detail: "Across four postgraduate programmes" },
  { label: "Years", value: "44+", detail: "Of engineering education in Telangana" },
  { label: "Accreditation", value: "A++", detail: "NAAC grade with NBA-accredited UG programmes" }
];

export const notices: ContentItem[] = [
  {
    id: "category-b-progress",
    title: "Category-B provisional selection process is under progress",
    slug: "category-b-provisional-selection-process",
    summary:
      "The process of preparing the list of candidates provisionally selected for B.E. 1st year Category-B admission is under progress.",
    category: "Admissions",
    date: "2026-07-09"
  },
  {
    id: "lateral-entry",
    title: "Requirements for B.E. II year lateral entry admission process TGECET 2026",
    slug: "lateral-entry-admission-process-tgecet-2026",
    summary:
      "Information for candidates joining B.E. II year through the TGECET 2026 convener quota.",
    category: "Admissions",
    date: "2026-07-08"
  },
  {
    id: "supplementary-exams",
    title: "B.E. IV and VI semester advanced supplementary examinations",
    slug: "be-iv-vi-advanced-supplementary-examinations-july-2026",
    summary:
      "Theory and practical examination notification for advanced supplementary examinations in July 2026.",
    category: "Examinations",
    date: "2026-07-04"
  }
];

export const events: ContentItem[] = [
  {
    id: "ai-fdp",
    title: "Online FDP on Artificial Intelligence and its Applications in ECE",
    slug: "fdp-artificial-intelligence-applications-ece",
    summary:
      "Faculty development programme organized by Electronics & ICT Academy, NIT Warangal with the Department of ECE, VCE.",
    category: "Faculty Development",
    date: "2026-07-20"
  },
  {
    id: "aicmsd-2026",
    title: "International Conference on Computational Mathematics, Statistics and Data Science",
    slug: "aicmsd-2026",
    summary:
      "Three day international conference in hybrid mode organized by the Department of Mathematics.",
    category: "Conference",
    date: "2026-07-23"
  }
];

export const recruiters = ["Accenture", "Amazon", "Capgemini", "Cognizant", "Deloitte", "Infosys", "TCS", "Wipro"];
