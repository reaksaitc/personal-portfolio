export type Technology = { name: string; icon: string; darkIcon?: string };
export type SkillGroup = { group: string; technologies: Technology[] };
const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@2.17.0/icons/${path}.svg`;

// Keep names beside their assets; counts and orbital positions derive from these records.
// Preliminary competency groups; no proficiency scores are implied.
export const SKILL_DATA: SkillGroup[] = [
  {
    group: 'Statistics & Data Science',
    technologies: [
      { name: 'Python', icon: devicon('python/python-original') },
      { name: 'R', icon: devicon('r/r-original') },
      { name: 'NumPy', icon: devicon('numpy/numpy-original') },
      { name: 'pandas', icon: '/icons/technologies/pandas.svg', darkIcon: '/icons/technologies/pandas-dark.svg' },
    ],
  },
  {
    group: 'Artificial Intelligence & Machine Learning',
    technologies: [
      { name: 'TensorFlow', icon: devicon('tensorflow/tensorflow-original') },
      { name: 'Keras', icon: '/icons/technologies/keras.svg' },
      { name: 'OpenCV', icon: devicon('opencv/opencv-original') },
      { name: 'scikit-learn', icon: devicon('scikitlearn/scikitlearn-original') },
    ],
  },
  {
    group: 'Data Analytics & Business Intelligence',
    technologies: [
      { name: 'Power BI', icon: '/icons/technologies/power-bi.svg' },
      { name: 'Microsoft Excel', icon: '/icons/technologies/excel.svg' },
      { name: 'MySQL', icon: devicon('mysql/mysql-original') },
      { name: 'PostgreSQL', icon: devicon('postgresql/postgresql-original') },
    ],
  },
  {
    group: 'Data Engineering & Databases',
    technologies: [
      { name: 'PySpark', icon: devicon('apachespark/apachespark-original') },
      { name: 'NestJS', icon: devicon('nestjs/nestjs-original') },
      { name: 'Streamlit', icon: devicon('streamlit/streamlit-original') },
    ],
  },
  {
    group: 'Application Development',
    technologies: [
      { name: 'Docker', icon: devicon('docker/docker-original') },
      { name: 'Git', icon: devicon('git/git-original') },
      { name: 'GitHub', icon: '/icons/technologies/github.svg', darkIcon: '/icons/technologies/github-dark.svg' },
    ],
  },
  {
    group: 'Development Tools',
    technologies: [
      { name: 'VS Code', icon: devicon('vscode/vscode-original') },
      { name: 'Jupyter Notebook', icon: devicon('jupyter/jupyter-original') },
    ],
  },
];

export const GALAXY_TECHNOLOGIES = SKILL_DATA.flatMap((group, category) =>
  group.technologies.map((technology) => ({ ...technology, group: group.group, category }))
);

// Usage contexts, not proficiency ratings. Preserve the audit's contribution limits.
export const TECHNOLOGY_EVIDENCE: Record<string, string> = {
  Python: 'Project use: transport image inference and data-processing scripts.',
  R: 'Implementation evidence is not yet documented in the portfolio audit.',
  NumPy: 'Project use: image arrays and inference processing in the transport pipeline.',
  pandas: 'Project use: tabular data preparation in the air-quality pipeline.',
  TensorFlow: 'Coursework / project use: a cat-and-dog CNN classifier.',
  Keras: 'Coursework / project use: CNN model construction and training experiments.',
  OpenCV: 'Research project use: image preprocessing and plate-region handling.',
  'scikit-learn': 'Project use: train/test splitting and classification evaluation in CNN and ANN workflows.',
  'Power BI': 'Project use: interactive HR and collaborative lung-cancer dashboards.',
  'Microsoft Excel': 'Team dashboard work includes workbook input data; individual advanced Excel operations are not established.',
  PySpark: 'Project use: cleaning and transforming air-quality forecast data.',
  MySQL: 'Implementation evidence is not yet documented in the portfolio audit.',
  PostgreSQL: 'Project use: air-quality storage and the shared teaching-evaluation backend.',
  NestJS: 'Internship use: contributions to the shared teaching-evaluation API.',
  Streamlit: 'Research project use: an interface for testing the transport inference pipeline.',
  Docker: 'Project use: containerization and deployment of application services.',
  Git: 'Project workflow: local history and account-linked contributions; no proficiency level implied.',
  GitHub: 'Project workflow: publishing artifacts and contributing to shared repositories.',
  'VS Code': 'Development environment; an editor is not evidence of a separate technical competency.',
  'Jupyter Notebook': 'Project artifacts include executed notebooks; the specific notebook interface and individual authorship are not established by the file format.',
};
