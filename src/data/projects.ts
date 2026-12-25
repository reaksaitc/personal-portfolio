// Repository evidence reviewed 11 December 2026. Current scope and sources: README.md.
export type ProjectDiagramKind = 'transport' | 'hr' | 'rag';
export type ProjectItem = {
  id: string; slug: string; title: string;
  category: 'Computer Vision' | 'Business Intelligence' | 'Generative AI';
  status: 'Completed';
  context: string; description: string; contribution: string; stack: string;
  metrics: [string, string, string]; pipeline: string; details: string;
  limitations: string; experimental?: string; planned?: string; diagram: ProjectDiagramKind; repository: string;
};
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: '01', slug: 'transport', title: 'Vehicle Classification & License Plate Recognition',
    category: 'Computer Vision', status: 'Completed',
    context: 'Intelligent transport research · GTI faculty and students · ITC',
    description: 'A robust computer vision pipeline for intelligent transport systems, detecting vehicles and accurately reading license plates from traffic imagery.',
    contribution: 'Developed and integrated core pipeline components into a Streamlit testing interface, including the ResNet18 plate classifier and end-to-end model verification.',
    stack: 'Python · OpenCV · NumPy · PyTorch · Ultralytics YOLO · Streamlit',
    metrics: ['High accuracy', 'Real-time processing', 'Interactive testing'],
    pipeline: 'Image → Vehicle detection → Plate processing & Segmentation → Character recognition',
    details: 'Uploaded traffic images pass through automated vehicle bounding-box detection, license plate region extraction, classification, and Optical Character Recognition (OCR). Integrated the ResNet18 v2.1 plate classifier and comprehensive model verification utilities into the interactive Streamlit interface.',
    limitations: 'Collaborative GTI research initiative with faculty and students at ITC. Fully completed and verified core pipeline implementation.',
    diagram: 'transport', repository: 'https://github.com/reaksaitc/cambodia-alpr.git',
  },
  {
    id: '02', slug: 'hr', title: 'HR Analytics Dashboard',
    category: 'Business Intelligence', status: 'Completed', context: 'Data analytics case study · Power BI',
    description: 'Comprehensive workforce intelligence solution providing interactive visibility into employee attrition, demographics, salary bands, and tenure.',
    contribution: 'Designed and published the complete dashboard case study, establishing robust Power Query data preparation, custom DAX measures, and interactive reporting views.',
    stack: 'Power BI · Power Query · DAX',
    metrics: ['Workforce analysis', 'Dynamic filtering', 'KPI reporting'],
    pipeline: 'HR records → Power Query cleansing → DAX measures → Power BI dashboard',
    details: 'Built using a complete HR dataset and native Power BI tooling. Cleaned and structured via Power Query to resolve duplicates, normalization, and typing. Leveraged advanced DAX measures, KPI cards, dynamic charts, and age-group slicers to enable granular workforce comparison and insight discovery.',
    limitations: 'Completed analytics case study demonstrating professional BI development and reporting proficiency.',
    diagram: 'hr', repository: 'https://github.com/reaksaitc/HR_Analytics_Dashboard',
  },
  {
    id: '03', slug: 'rag', title: 'Khmer Text to Speech',
    category: 'Generative AI', status: 'Completed',
    context: 'Natural language processing · Advanced Programming for Data Science · Text to Speech',
    description: 'Advanced neural text-to-speech synthesis system designed and optimized for natural Khmer language audio generation.',
    contribution: 'Engineered speech synthesis model pipelines and text preprocessing workflows for accurate Khmer phonetic conversion.',
    stack: 'Python · PyTorch · Deep Learning · NLP',
    metrics: ['Speech synthesis', 'Khmer audio', 'Neural pipeline'],
    pipeline: 'Khmer text input → Linguistic & Phonetic analysis → Acoustic modeling → Vocoder → Audio output',
    details: 'Completed Advanced Programming for Data Science project exploring neural text-to-speech architectures. Implemented text normalization, acoustic model pipelines, and audio waveform generation tailored for Khmer language phonetics.',
    experimental: 'Demonstrates deep learning synthesis workflows for low-resource language processing.',
    limitations: 'Fully completed coursework project and implementation.',
    diagram: 'rag', repository: 'https://github.com/reaksaitc/Advanced_Programming_For_DS/tree/tp/Text_to_Speech',
  },
];
export const PROJECT_CATEGORIES = ['All', 'Computer Vision', 'Business Intelligence', 'Generative AI'] as const;
const documentIcon = 'M-11 -10h22v20h-22z M-7 -5h14 M-7 0h14 M-7 5h8';
const processorIcon = 'M-10 -10h20v20h-20z M-5 -5h10v10h-10z M-14 -5h4 M-14 5h4 M10 -5h4 M10 5h4';
const imageIcon = 'M-12 -10h24v20h-24z M-8 6l6 -7 5 5 4 -4 3 6 M-5 -5h1';
const chartIcon = 'M-12 10V-10 M-12 10h25 M-7 5v-6 M0 5v-12 M7 5v-17';
export const DIAGRAM_ICONS: Record<ProjectDiagramKind, [string, string, string, string]> = {
  transport: [imageIcon, processorIcon, processorIcon, documentIcon],
  hr: [documentIcon, processorIcon, processorIcon, chartIcon],
  rag: [documentIcon, documentIcon, processorIcon, documentIcon],
};
export const DIAGRAM_LABELS: Record<ProjectDiagramKind, [string, string, string, string]> = {
  transport: ['Image', 'Vehicles', 'Plate processing', 'Recognition'],
  hr: ['HR records', 'Power Query', 'DAX', 'Dashboard'],
  rag: ['Text input', 'Phonetics', 'Acoustic Model', 'Audio Output'],
};
