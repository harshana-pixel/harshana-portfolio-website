export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Web' | 'DevOps' | 'Version Control';
  categoryLabel: string;
  description: string;
  details: string;
  stackLabel: string;
  image: string;
  imageAlt: string;
  repoListUrl: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Harshana K',
  githubUsername: 'harshana-pixel',
  headline: 'CSE Student | Cloud & AI/ML Enthusiast | Aspiring Software Developer',
  location: 'Coimbatore, India',
  email: 'harshana87@gmail.com',
  githubUrl: 'https://github.com/harshana-pixel',
  repositoriesUrl: 'https://github.com/harshana-pixel?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/harshanaaa/',
  heroImage: '/src/assets/images/hero_workspace_editorial_1798647723994.jpg',
  heroImageAlt: 'Minimalist student desk with an open laptop, cobalt notebook, and soft morning daylight',
  education: {
    institution: 'Sri Ramakrishna Institute of Technology',
    department: 'Computer Science and Engineering (CSE)',
    degree: 'B.E. Computer Science and Engineering',
    location: 'Coimbatore, India',
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'github-calculator',
    index: '01',
    title: 'GitHub Calculator',
    category: 'Web',
    categoryLabel: 'Web Development',
    description: 'A simple calculator using HTML, CSS and JavaScript.',
    details: 'Built with HTML, CSS and JavaScript as a straightforward browser-based calculator project hosted on GitHub.',
    stackLabel: 'HTML · CSS · JavaScript',
    image: '/src/assets/images/project_calculator_1798647724685.jpg',
    imageAlt: 'Minimalist brushed aluminum and matte gray desktop calculator with a cobalt-blue accent key',
    repoListUrl: 'https://github.com/harshana-pixel?tab=repositories',
  },
  {
    id: 'automated-exam-rollback',
    index: '02',
    title: 'Automated Exam Rollback',
    category: 'DevOps',
    categoryLabel: 'DevOps',
    description: 'A DevOps-based automated rollback system for an online examination system.',
    details: 'Designed as a DevOps-based automated rollback system focused on an online examination system.',
    stackLabel: 'DevOps · Automated Rollback',
    image: '/src/assets/images/project_exam_rollback_1798647724960.jpg',
    imageAlt: 'Architectural isometric render of modular frosted glass blocks connected by a cobalt rollback path',
    repoListUrl: 'https://github.com/harshana-pixel?tab=repositories',
  },
  {
    id: 'git-practice',
    index: '03',
    title: 'GitPractice',
    category: 'Version Control',
    categoryLabel: 'Version Control',
    description: 'A repository for practising Git and GitHub commands and version control concepts.',
    details: 'Dedicated hands-on repository created for practising Git and GitHub commands alongside core version control concepts.',
    stackLabel: 'Git · GitHub',
    image: '/src/assets/images/project_git_practice_1798647725626.jpg',
    imageAlt: 'Minimalist brushed aluminum and slate curved tracks diverging and merging with a cobalt node',
    repoListUrl: 'https://github.com/harshana-pixel?tab=repositories',
  },
  {
    id: 'personal-portfolio',
    index: '04',
    title: 'Personal Portfolio',
    category: 'Web',
    categoryLabel: 'Web Development',
    description: 'A modern, responsive personal portfolio showcasing my skills, projects and technical interests.',
    details: 'A modern, responsive personal portfolio bringing together education, skills, development tools, technical interests, and GitHub projects.',
    stackLabel: 'Responsive Web · Portfolio',
    image: '/src/assets/images/project_portfolio_1798647726605.jpg',
    imageAlt: 'Editorial flat-lay of crisp white grid paper sheets beside a laptop edge and steel ruler',
    repoListUrl: 'https://github.com/harshana-pixel?tab=repositories',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    title: 'Programming & Database',
    items: ['Python', 'C', 'C++', 'MySQL'],
  },
  {
    title: 'Version Control',
    items: ['Git', 'GitHub'],
  },
];

export const DEVELOPMENT_TOOLS: string[] = [
  'Visual Studio Code',
  'Postman',
  'Figma',
];

export const TECHNICAL_INTERESTS: string[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
  'Web Development',
  'Software Development',
  'DevOps',
];
