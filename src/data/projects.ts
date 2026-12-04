export type ProjectDiagramKind = 'cms' | 'jomnus' | 'enrollment' | 'shop';

export type ProjectItem = {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Backend' | 'Frontend';
  description: string;
  stack: string;
  metrics: [string, string, string];
  pipeline: string;
  details: string;
  diagram: ProjectDiagramKind;
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: '01',
    title: 'SAAT Water & SAAT Wash CMS Platform',
    category: 'Full-Stack',
    description:
      'Bilingual content management platform enabling non-technical staff to manage two brand websites without code changes.',
    stack: 'NestJS · TypeORM · Next.js · React · PostgreSQL · MinIO',
    metrics: ['2 brand websites', 'Khmer / English', 'Admin back-office'],
    pipeline: 'Admin → CMS API → Database → Public sites',
    details:
      'Built Admin APIs and Admin Back-Office features, including content versioning, media library, security, site and SEO settings.',
    diagram: 'cms',
  },
  {
    id: '02',
    title: 'Jomnus Website (ជំនួស)',
    category: 'Full-Stack',
    description: 'Micro-task platform connecting users with everyday or personal requests.',
    stack: 'NestJS · Next.js',
    metrics: ['Micro-task platform', 'User requests', 'Web application'],
    pipeline: 'User → Request → Platform → Tasks',
    details: 'Developed a micro-task web platform using NestJS and Next.js.',
    diagram: 'jomnus',
  },
  {
    id: '03',
    title: 'Enrollment Management System',
    category: 'Backend',
    description: 'Web system for student enrollment with CRUD and authentication.',
    stack: 'Java · Spring Boot',
    metrics: ['Student enrollment', 'CRUD', 'Authentication'],
    pipeline: 'User → Authentication → Enrollment → Records',
    details: 'Built a student enrollment web system with CRUD operations and authentication.',
    diagram: 'enrollment',
  },
  {
    id: '04',
    title: 'Perfume E-Commerce Website',
    category: 'Frontend',
    description: 'Online store with dynamic product display, search and shopping cart.',
    stack: 'Vue.js',
    metrics: ['Product display', 'Search', 'Shopping cart'],
    pipeline: 'Shopper → Products → Search → Cart',
    details: 'Built a Vue.js online store with dynamic product display, search and shopping cart.',
    diagram: 'shop',
  },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'Backend', 'Frontend'] as const;

export const DIAGRAM_ICONS: Record<ProjectDiagramKind, [string, string, string, string]> = {
  cms: [
    'M-12 -10h24v20h-24z M-12 -4h24 M-6 0v7',
    'M-12 -10h24v20h-24z M-8 -5h16 M-8 0h16 M-8 5h10',
    'M-12 -7a12 5 0 1 0 24 0a12 5 0 1 0 -24 0 M-12 -7v14c0 7 24 7 24 0v-14 M-12 0c0 7 24 7 24 0',
    'M-12 -9h24v18h-24z M-12 -3h24 M-7 1h8 M-7 5h15',
  ],
  jomnus: [
    'M0 -12a5 5 0 1 0 0 10a5 5 0 1 0 0 -10 M-11 12v-4q11 -12 22 0v4z',
    'M-12 -12h24v24h-24z M-4 -12v24 M4 -12v24 M-12 -4h24 M-12 4h24',
    'M-12 10h24 M-9 5l7 -7 5 4 9 -13',
    'M-10 -8h20v16h-20z M0 -8v16 M-12 -8h24v-5h-24z',
  ],
  enrollment: [
    'M-12 -8h24v16h-24z M-5 -3l-4 3 4 3 M5 -3l4 3 -4 3',
    'M-11 -10h22v20h-22z M-7 -5h14 M-7 0h14 M-7 5h8',
    'M-12 -7a12 5 0 1 0 24 0a12 5 0 1 0 -24 0 M-12 -7v14c0 7 24 7 24 0v-14 M-12 0c0 7 24 7 24 0',
    'M-12 10V-10 M-12 10h25 M-7 5v-6 M0 5v-12 M7 5v-17',
  ],
  shop: [
    'M-12 -10h24v20h-24z M-12 -4h24 M-6 0v7',
    'M-12 -10h24v20h-24z M-8 -5h16 M-8 0h16 M-8 5h10',
    'M-12 -7a12 5 0 1 0 24 0a12 5 0 1 0 -24 0 M-12 -7v14c0 7 24 7 24 0v-14 M-12 0c0 7 24 7 24 0',
    'M-12 -9h24v18h-24z M-12 -3h24 M-7 1h8 M-7 5h15',
  ],
};

export const DIAGRAM_LABELS: Record<ProjectDiagramKind, [string, string, string, string]> = {
  cms: ['Admin', 'CMS API', 'Database', 'Public sites'],
  jomnus: ['User', 'Request', 'Platform', 'Tasks'],
  enrollment: ['User', 'Auth', 'Enrollment', 'Records'],
  shop: ['Shopper', 'Products', 'Search', 'Cart'],
};
