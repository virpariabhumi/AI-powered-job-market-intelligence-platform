// Realistic dataset based on teammates' extracted skill_list.csv and Indian job market data

export const TARGET_ROLES = [
  { id: 'ds_ai', name: 'AI & Data Science', icon: 'Sparkles', demandGrowth: '+34%' },
  { id: 'fullstack', name: 'Full Stack Web Development', icon: 'Code', demandGrowth: '+28%' },
  { id: 'cloud_devops', name: 'Cloud & DevOps Engineering', icon: 'Cloud', demandGrowth: '+41%' },
];

export const ROLE_DETAILS = {
  ds_ai: {
    title: 'AI & Data Science Specialist',
    summary: 'Analyzes high-volume data, builds NLP/ML models, and integrates generative intelligence into production systems.',
    totalJobsAnalyzed: '14,820 active listings',
    topSkills: [
      { name: 'Python', demandScore: 94, saturation: 'High Competition', status: 'warning', ratio: '8.4 applicants/job' },
      { name: 'Machine Learning', demandScore: 89, saturation: 'Moderate', status: 'neutral', ratio: '4.2 applicants/job' },
      { name: 'SQL', demandScore: 88, saturation: 'High Competition', status: 'warning', ratio: '7.8 applicants/job' },
      { name: 'FastAPI / Flask', demandScore: 78, saturation: 'Low / High Demand', status: 'opportunity', ratio: '1.9 applicants/job' },
      { name: 'Docker', demandScore: 72, saturation: 'Low / High Demand', status: 'opportunity', ratio: '2.1 applicants/job' },
      { name: 'NLP & LLM Tuning', demandScore: 85, saturation: 'Surging / Low Saturation', status: 'opportunity', ratio: '1.4 applicants/job' },
    ],
    graphNodes: [
      { id: 'python', label: 'Python', category: 'core', weight: 95, x: 200, y: 150 },
      { id: 'ml', label: 'Machine Learning', category: 'core', weight: 90, x: 340, y: 110 },
      { id: 'sql', label: 'SQL', category: 'core', weight: 88, x: 130, y: 260 },
      { id: 'pandas', label: 'Pandas / NumPy', category: 'tool', weight: 82, x: 260, y: 270 },
      { id: 'docker', label: 'Docker', category: 'ops', weight: 70, x: 420, y: 240 },
      { id: 'fastapi', label: 'FastAPI', category: 'backend', weight: 75, x: 320, y: 340 },
      { id: 'nlp', label: 'NLP / LLMs', category: 'advanced', weight: 85, x: 450, y: 140 },
    ],
    graphEdges: [
      { from: 'python', to: 'ml', strength: 90 },
      { from: 'python', to: 'pandas', strength: 95 },
      { from: 'python', to: 'sql', strength: 80 },
      { from: 'ml', to: 'nlp', strength: 85 },
      { from: 'python', to: 'fastapi', strength: 75 },
      { from: 'fastapi', to: 'docker', strength: 82 },
      { from: 'ml', to: 'docker', strength: 68 },
    ],
    projectBlueprints: [
      {
        id: 'p1',
        title: 'Real-Time Job Market NLP Intelligence Engine',
        targetedGap: 'FastAPI + NLP + Docker',
        difficulty: 'Intermediate',
        timeline: '10-14 days',
        description: 'Scrapes live tech job postings, extracts emerging skills via HuggingFace transformer models, and exposes REST endpoints containerized in Docker.',
        tags: ['Python', 'FastAPI', 'HuggingFace', 'Docker', 'PostgreSQL'],
        deliverables: [
          'Live REST API endpoint with Swagger docs',
          'Automated skill frequency extraction worker',
          'Dockerfile and docker-compose deployment script'
        ]
      },
      {
        id: 'p2',
        title: 'Interactive Skill Saturation & Career Radar Dashboard',
        targetedGap: 'Data Analysis + Interactive Visualization',
        difficulty: 'Beginner-Intermediate',
        timeline: '7 days',
        description: 'Processes regional Indian job listings from Kaggle/LinkedIn, calculates applicant-to-opening ratios, and surfaces high-competition alerts.',
        tags: ['Python', 'Pandas', 'Streamlit / React', 'Plotly'],
        deliverables: [
          'Calculated saturation indices for top 25 tech roles',
          'Interactive filtered charts by city (Bengaluru, Pune, Hyderabad)'
        ]
      }
    ]
  },
  fullstack: {
    title: 'Full Stack Web Developer',
    summary: 'Architects intuitive user interfaces and scales high-performance backend microservices with real-time capabilities.',
    totalJobsAnalyzed: '21,340 active listings',
    topSkills: [
      { name: 'JavaScript / React', demandScore: 96, saturation: 'High Competition', status: 'warning', ratio: '9.2 applicants/job' },
      { name: 'Node.js', demandScore: 87, saturation: 'High Competition', status: 'warning', ratio: '6.5 applicants/job' },
      { name: 'TypeScript', demandScore: 89, saturation: 'Moderate / High Demand', status: 'opportunity', ratio: '3.1 applicants/job' },
      { name: 'PostgreSQL / SQL', demandScore: 84, saturation: 'Moderate', status: 'neutral', ratio: '4.8 applicants/job' },
      { name: 'Docker / CI-CD', demandScore: 76, saturation: 'Surging / Low Saturation', status: 'opportunity', ratio: '2.0 applicants/job' },
    ],
    graphNodes: [
      { id: 'react', label: 'React', category: 'frontend', weight: 95, x: 180, y: 150 },
      { id: 'ts', label: 'TypeScript', category: 'core', weight: 90, x: 300, y: 120 },
      { id: 'node', label: 'Node.js', category: 'backend', weight: 88, x: 300, y: 260 },
      { id: 'postgres', label: 'PostgreSQL', category: 'database', weight: 80, x: 420, y: 260 },
      { id: 'tailwind', label: 'Tailwind CSS', category: 'frontend', weight: 85, x: 140, y: 260 },
      { id: 'docker', label: 'Docker', category: 'ops', weight: 75, x: 420, y: 140 },
    ],
    graphEdges: [
      { from: 'react', to: 'ts', strength: 92 },
      { from: 'react', to: 'tailwind', strength: 88 },
      { from: 'node', to: 'ts', strength: 85 },
      { from: 'node', to: 'postgres', strength: 90 },
      { from: 'node', to: 'docker', strength: 78 },
    ],
    projectBlueprints: [
      {
        id: 'p3',
        title: 'Collaborative Real-Time Workspace with WebSocket Sync',
        targetedGap: 'TypeScript + WebSockets + Redis',
        difficulty: 'Advanced',
        timeline: '14 days',
        description: 'Multiplayer interactive canvas with instant state synchronization, JWT role-based auth, and PostgreSQL database migrations.',
        tags: ['React', 'TypeScript', 'Node.js', 'Redis', 'PostgreSQL'],
        deliverables: [
          'Sub-50ms latency collaboration engine',
          'Production-grade Docker compose container cluster'
        ]
      }
    ]
  },
  cloud_devops: {
    title: 'Cloud & DevOps Engineer',
    summary: 'Designs resilient cloud architecture, orchestrates Kubernetes workloads, and automates CI/CD pipelines.',
    totalJobsAnalyzed: '11,400 active listings',
    topSkills: [
      { name: 'Docker', demandScore: 95, saturation: 'Moderate', status: 'opportunity', ratio: '3.4 applicants/job' },
      { name: 'Kubernetes', demandScore: 91, saturation: 'High Demand / Low Supply', status: 'opportunity', ratio: '1.8 applicants/job' },
      { name: 'AWS', demandScore: 92, saturation: 'Moderate', status: 'opportunity', ratio: '3.0 applicants/job' },
      { name: 'Linux & Bash', demandScore: 86, saturation: 'High Competition', status: 'warning', ratio: '7.1 applicants/job' },
      { name: 'Terraform', demandScore: 82, saturation: 'Surging / Rare Skill', status: 'opportunity', ratio: '1.2 applicants/job' },
    ],
    graphNodes: [
      { id: 'docker', label: 'Docker', category: 'container', weight: 95, x: 180, y: 180 },
      { id: 'k8s', label: 'Kubernetes', category: 'orchestration', weight: 92, x: 320, y: 140 },
      { id: 'aws', label: 'AWS', category: 'cloud', weight: 90, x: 440, y: 200 },
      { id: 'terraform', label: 'Terraform', category: 'iac', weight: 84, x: 300, y: 280 },
      { id: 'linux', label: 'Linux/Bash', category: 'core', weight: 88, x: 160, y: 290 },
    ],
    graphEdges: [
      { from: 'docker', to: 'k8s', strength: 95 },
      { from: 'k8s', to: 'aws', strength: 88 },
      { from: 'terraform', to: 'aws', strength: 90 },
      { from: 'linux', to: 'docker', strength: 85 },
      { from: 'linux', to: 'terraform', strength: 75 },
    ],
    projectBlueprints: [
      {
        id: 'p4',
        title: 'GitOps Microservices Cluster on AWS with Terraform & ArgoCD',
        targetedGap: 'Kubernetes + Terraform (IaC)',
        difficulty: 'Advanced',
        timeline: '14 days',
        description: 'End-to-end automated deployment pipeline deploying containerized services with zero-downtime rolling updates and Prometheus monitoring.',
        tags: ['AWS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus'],
        deliverables: [
          'Modular Terraform scripts creating VPC, EKS, and IAM policies',
          'ArgoCD GitOps declarative repo setup'
        ]
      }
    ]
  }
};
