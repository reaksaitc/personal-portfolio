export const PROFILE = {
  name: 'DIN REAKSA',
  familyName: 'DIN',
  givenName: 'REAKSA',
  title: 'Data Science Engineering',
  academicStatus: 'Final-year engineering student',
  university: 'Institute of Technology of Cambodia (ITC)',
  department: 'Applied Mathematics and Statistics (AMS)',
  location: 'Phnom Penh, Cambodia',
  email: 'reaksa.itc@gmail.com',
  phone: '+855 964 874 115',
  github: 'https://github.com/reaksaitc',
  repositories: 'https://github.com/reaksaitc?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/reaksa-din-58082b390/',
  portraitSrc: '/profile.png',
  cvHref: '/cv.pdf',
  summary: 'I explore how data and software can solve practical problems—from workforce dashboards to collaborative computer vision research at ITC.',
  about: 'I am a final-year Data Science Engineering student at ITC, studying in the Department of Applied Mathematics and Statistics. I am interested in work that connects statistical thinking, artificial intelligence, and useful software.',
  approach: 'My internship introduced me to backend development for an academic feedback system. In research and coursework, I work with others to connect models, data processing, and interfaces. I am continuing to develop these capabilities through practical projects in a Cambodian context.',
} as const;

export const ROLES = ['Statistics & Data Science', 'Artificial Intelligence', 'Analytics & Engineering'] as const;

// Python profile tokens consumed by the original terminal animation.
export const PROFILE_LINES: [string, string][][] = [
  [['comment', '# From questions to data, models, and insight.']],
  [['variable', 'profile'], ['', ' = {']],
  [['', '    '], ['string', '"name"'], ['', ': '], ['string', '"DIN REAKSA"'], ['', ',']],
  [['', '    '], ['string', '"field"'], ['', ': '], ['string', '"Data Science Engineering"'], ['', ',']],
  [['', '    '], ['string', '"university"'], ['', ': '], ['string', '"ITC"'], ['', ',']],
  [['', '    '], ['string', '"department"'], ['', ': '], ['string', '"AMS"'], ['', ',']],
  [['', '    '], ['string', '"focus"'], ['', ': [']],
  [['', '        '], ['string', '"statistics"'], ['', ', '], ['string', '"AI"'], ['', ',']],
  [['', '        '], ['string', '"analytics"'], ['', ', '], ['string', '"engineering"']],
  [['', '    ],']],
  [['', '}']],
  [['', '']],
  [['keyword', 'for'], ['', ' '], ['variable', 'area'], ['', ' '], ['keyword', 'in'], ['', ' '], ['variable', 'profile'], ['', '['], ['string', '"focus"'], ['', ']:']],
  [['', '    '], ['variable', 'print'], ['', '('], ['string', 'f"Exploring {area}"'], ['', ')']],
];
