type ExperienceEntry = {
  id: string;
  code: string;
  status: string;
  monthLabel: string;
  year: string;
  period: string;
  role: string;
  company: string;
  projectLabel: string;
  projectName: string;
  summary: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  bullets: string[];
};

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'reda-detail', code: 'EXP_001', status: '[ INTERNSHIP ]',
    monthLabel: 'AUG — OCT', year: '2026', period: 'August – October 2026',
    role: 'Backend Developer Intern',
    company: 'Research and Data Analytics Lab (ReDA Lab) · ITC',
    projectLabel: 'Academic systems / Software development',
    projectName: 'Digital Teaching Evaluation System',
    summary: 'Contributed to a digital teaching evaluation system supporting academic feedback management and the evaluation process at ITC.',
    metrics: [],
    stack: ['NestJS', 'PostgreSQL', 'Software Testing'],
    bullets: [
      'Contributed backend changes and software testing for a shared system used to collect and manage academic feedback.',
      'Worked with the ReDA Lab team; repository history supports contributions to the NestJS API, rather than sole ownership of the application.',
    ],
  },
  {
    id: 'gti-detail', code: 'EXP_002', status: '[ RESEARCH ]',
    monthLabel: '2025 — 2026', year: '2025', period: '2025 – 2026',
    role: 'Computer Vision Research Contributor',
    company: 'Department of Transport and Infrastructure Engineering (GTI) · ITC',
    projectLabel: 'Interdisciplinary research / Intelligent transport',
    projectName: 'Automated Vehicle Classification & License Plate Recognition',
    summary: 'Collaborated with faculty and students on an intelligent transport research initiative using computer vision.',
    metrics: [],
    stack: ['Python', 'OpenCV', 'Streamlit', 'Model Integration'],
    bullets: [
      'Collaborated with faculty and students in the Department of Transport and Infrastructure Engineering.',
      'Contributed to a computer vision pipeline for vehicle classification and license plate recognition in the CCTV research context.',
      'Integrated classifier updates and model verification into the image-testing interface; see the selected transport project for implementation details.',
    ],
  },
];
