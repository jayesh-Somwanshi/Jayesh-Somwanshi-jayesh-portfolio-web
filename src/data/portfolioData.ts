export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'cpu' | 'layers' | 'database' | 'cloud' | 'git' | 'wrench';
  skills: string[];
}

export interface ProjectInitiative {
  id: string;
  title: string;
  category: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  architectureFlow: string[];
  impactMetric: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  projects: {
    name: string;
    bullets: string[];
    tags: string[];
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  graduated: string;
  cgpa: string;
  focus: string[];
}

export const portfolioData = {
  personal: {
    name: 'Jayesh Somwanshi',
    initials: 'JS',
    headline: 'Software Developer',
    subHeadline: 'Java, Spring Boot, Microservices & AI Integration Engineer',
    experienceYears: '3.3+',
    location: 'Ahmedabad, Gujarat / Pune, Maharashtra, India',
    availability: 'Open to Software Developer & Backend Engineering Roles',
    phoneRaw: '7387533172',
    phoneFormatted: '+91 73875 33172',
    phoneHref: 'tel:+917387533172',
    whatsappHref: 'https://wa.me/917387533172?text=Hi%20Jayesh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
    email: 'jayeshsomwanshi29@gmail.com',
    linkedinDisplay: 'linkedin.com/in/jayesh-somwanshi',
    linkedinUrl: 'https://www.linkedin.com/in/jayesh-somwanshi',
    resumePdfUrl: `${import.meta.env.BASE_URL}Jayesh_Somwanshi_Resume_3.3.pdf`,
    resumeFileName: 'Jayesh_Somwanshi_Resume_3.3.pdf',
    summary:
      'Dynamic and dedicated Software Developer with 3.3 years of hands-on experience engineering high-performance backend systems. Proficient in Java, Spring Boot, and microservices architecture, with a proven track record of designing reliable RESTful APIs, modern database management solutions, and integrating AI capabilities (LLMs, OCR, Vector search). Strong problem-solving aptitude focused on writing clean, scalable code aligned with agile methodologies.',
  },

  metrics: [
    {
      label: 'Experience',
      value: '3.3+ Years',
      detail: 'Production Backend & API Engineering',
    },
    {
      label: 'Core Architecture',
      value: 'Microservices',
      detail: 'Java, Spring Boot, API Gateway & RBAC',
    },
    {
      label: 'AI Engineering',
      value: 'LLMs & RAG',
      detail: 'OCR, Chunking, Vector Search & Google AI',
    },
    {
      label: 'Cloud & Scale',
      value: 'AWS Cloud',
      detail: 'EC2, ECS, ECR, Lambda, RDS & ELB',
    },
  ],

  pillars: [
    {
      title: 'Resilient Microservices & Security',
      description:
        'Architecting distributed Spring Boot backends with centralized API Gateways, inter-service communication, and granular Role-Based Access Control (RBAC).',
    },
    {
      title: 'Applied AI & RAG Pipelines',
      description:
        'Building production AI microservices like RAGAssist (OCR, chunking, vector embeddings, streaming semantic Q&A) and Google AI Studio generative workflows.',
    },
    {
      title: 'High-Integrity Data & Ledger Systems',
      description:
        'Designing zero-data-loss RESTful APIs for financial transactions alongside optimized PostgreSQL, MySQL, Elasticsearch, and Vector database layers.',
    },
  ],

  skillCategories: [
    {
      id: 'backend',
      title: 'Backend & Core',
      subtitle: 'Object-oriented foundations & concurrency',
      icon: 'cpu',
      skills: [
        'Core Java',
        'J2EE',
        'OOPS',
        'Collections Framework',
        'Multithreading',
        'Exception Handling',
        'JDBC',
      ],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & APIs',
      subtitle: 'Enterprise service design & persistence',
      icon: 'layers',
      skills: [
        'Spring Framework',
        'Spring Boot',
        'Microservices',
        'Spring Data JPA / Hibernate',
        'RESTful APIs',
        'API Gateway',
        'RBAC Security',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Search',
      subtitle: 'Relational integrity & vector retrieval',
      icon: 'database',
      skills: [
        'MySQL',
        'PostgreSQL',
        'Elasticsearch',
        'Vector Databases',
        'Query Optimization',
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud & AWS',
      subtitle: 'Containerized & serverless infrastructure',
      icon: 'cloud',
      skills: [
        'AWS EC2',
        'AWS ECR',
        'AWS ECS',
        'AWS Lambda',
        'AWS RDS',
        'DynamoDB',
        'Elastic Load Balancing',
        'Auto Scaling',
      ],
    },
    {
      id: 'devops',
      title: 'DevOps & CI/CD',
      subtitle: 'Automated delivery & build pipelines',
      icon: 'git',
      skills: ['CI/CD Pipeline', 'Git', 'GitHub', 'Maven'],
    },
    {
      id: 'tools',
      title: 'Tools & IDEs',
      subtitle: 'Development, runtime & API testing',
      icon: 'wrench',
      skills: [
        'IntelliJ IDEA',
        'Eclipse',
        'Spring Tool Suite (STS)',
        'Visual Studio Code',
        'Apache Tomcat',
        'Postman',
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'infusion-analysts',
      company: 'Infusion Analysts',
      role: 'Jr. Java Developer',
      period: 'Jan 2025 – Present',
      location: 'Ahmedabad, Gujarat',
      current: true,
      projects: [
        {
          name: 'Client Project: EdTech – Microservice-Based Learning Platform',
          bullets: [
            'Architected a highly scalable microservices learning management backend using Spring Boot and PostgreSQL.',
            'Implemented an API Gateway facilitating centralized routing, microservice communication, and robust authentication.',
            'Developed a secure identity authorization service configured with granular role-based access control (RBAC).',
            'Engineered core system workflows handling specific administrative (Console), institute (Launchpad), and student service suites.',
            'Built RAGAssist, an AI microservice enabling context-aware semantic Q&A using text chunking, OCR, and vector embeddings over academic PDFs/images to stream responses.',
          ],
          tags: [
            'Spring Boot',
            'Microservices',
            'PostgreSQL',
            'API Gateway',
            'RBAC',
            'RAGAssist',
            'OCR & Vector Embeddings',
          ],
        },
        {
          name: 'Cross-Platform AI-Based Ad Generator',
          bullets: [
            'Drafted comprehensive Software Requirements Specifications (SRS) ensuring clear cross-platform architectural blueprints.',
            'Integrated external Graph and platform APIs (Facebook, Instagram, YouTube, Snapchat) to automate ad delivery pipelines.',
            'Leveraged Google AI Studio APIs to implement robust text-to-image workflows and generative marketing text creation.',
          ],
          tags: [
            'SRS Architecture',
            'Facebook & Instagram Graph API',
            'YouTube & Snapchat APIs',
            'Google AI Studio',
            'Text-to-Image',
          ],
        },
      ],
    },
    {
      id: 'softwarescope',
      company: 'SoftwareScope Technologies',
      role: 'Software Engineer',
      period: 'Aug 2023 – Dec 2024',
      location: 'Pune, Maharashtra',
      current: false,
      projects: [
        {
          name: 'Bank Management System',
          bullets: [
            'Engineered backend business logic for key transactions (withdrawals, deposits, account setups) using Java and Spring Boot.',
            'Built high-throughput RESTful API endpoints ensuring zero-data-loss execution constraints for ledger systems.',
            'Maintained and optimized database queries ensuring consistency and safety for user profile entries.',
          ],
          tags: [
            'Core Java',
            'Spring Boot',
            'RESTful APIs',
            'Ledger Integrity',
            'SQL Optimization',
          ],
        },
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'edtech-lms',
      title: 'EdTech Microservice-Based Learning Platform',
      category: 'Distributed Backend Architecture',
      company: 'Infusion Analysts (Client Project)',
      period: 'Jan 2025 – Present',
      summary:
        'Enterprise learning management backend engineered with modular Spring Boot microservices, centralized API Gateway routing, and multi-suite workflows for administrators, institutes, and students.',
      highlights: [
        'Centralized API Gateway managing cross-service routing and authentication.',
        'Granular Identity & Authorization service enforcing Role-Based Access Control (RBAC).',
        'Dedicated service suites for Console (Admin), Launchpad (Institute), and Student portals.',
      ],
      techStack: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'API Gateway', 'RBAC'],
      architectureFlow: [
        'Client Apps (Console / Launchpad / Student)',
        'API Gateway & Auth',
        'RBAC Identity Service',
        'LMS Microservices + PostgreSQL',
      ],
      impactMetric: 'Multi-tenant RBAC + Modular Suite Isolation',
    },
    {
      id: 'ragassist',
      title: 'RAGAssist — Context-Aware Academic AI Microservice',
      category: 'AI / LLM & Vector Search',
      company: 'Infusion Analysts',
      period: 'Jan 2025 – Present',
      summary:
        'Specialized AI microservice powering real-time, context-aware semantic Q&A across academic PDFs and scanned images with streaming responses.',
      highlights: [
        'Automated ingestion pipeline combining OCR extraction and intelligent text chunking.',
        'Vector embedding generation and similarity retrieval over Vector Databases.',
        'Low-latency streaming Q&A responses grounded in academic source material.',
      ],
      techStack: ['Java / Spring Boot', 'LLMs', 'OCR', 'Text Chunking', 'Vector Databases', 'Streaming API'],
      architectureFlow: [
        'Academic PDFs & Images',
        'OCR + Text Chunking',
        'Vector Embeddings DB',
        'Semantic Retrieval & Streaming Q&A',
      ],
      impactMetric: 'Real-time Grounded Semantic Streaming',
    },
    {
      id: 'ai-ad-generator',
      title: 'Cross-Platform AI-Based Ad Generator',
      category: 'Generative AI & Social Graph APIs',
      company: 'Infusion Analysts',
      period: '2025',
      summary:
        'End-to-end automated campaign creation and publishing pipeline integrating Google AI Studio generative workflows with major social advertising networks.',
      highlights: [
        'Authored comprehensive Software Requirements Specifications (SRS) for cross-platform alignment.',
        'Integrated Facebook, Instagram, YouTube, and Snapchat platform/Graph APIs for automated ad delivery.',
        'Implemented Google AI Studio text-to-image generation and high-converting marketing copy creation.',
      ],
      techStack: ['Google AI Studio', 'Meta Graph API', 'YouTube API', 'Snapchat API', 'SRS Blueprints', 'REST APIs'],
      architectureFlow: [
        'SRS Campaign Blueprint',
        'Google AI Studio (Text + Image)',
        'Unified Ad Orchestrator',
        'FB / IG / YT / Snap Delivery',
      ],
      impactMetric: '4 Major Social Ad Platforms Automated',
    },
    {
      id: 'bank-management',
      title: 'Bank Management System',
      category: 'FinTech & Core Transactions',
      company: 'SoftwareScope Technologies',
      period: 'Aug 2023 – Dec 2024',
      summary:
        'Mission-critical financial backend supporting account lifecycle operations and high-throughput transactional APIs under strict zero-data-loss guarantees.',
      highlights: [
        'Core transaction workflows for deposits, withdrawals, and customer account setups.',
        'High-throughput RESTful endpoints built with strict zero-data-loss ledger constraints.',
        'Database query tuning and transactional safety for consistent user profile management.',
      ],
      techStack: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL / PostgreSQL', 'RESTful APIs'],
      architectureFlow: [
        'Transaction Request',
        'Spring Boot Validation',
        'Atomic Ledger Engine',
        'ACID Database Persistence',
      ],
      impactMetric: 'Zero-Data-Loss Transactional Ledger',
    },
  ] as ProjectInitiative[],

  education: [
    {
      id: 'msc-cs',
      institution: 'Dr. Babasaheb Ambedkar Open University',
      degree: 'Master of Science (M.Sc.) in Computer Science',
      graduated: 'June 2026',
      cgpa: '7.53 CGPA',
      focus: [
        'Distributed & Backend Computing',
        'Advanced Algorithms & Software Architecture',
        'Database Systems & AI Foundations',
      ],
    },
    {
      id: 'bsc-it',
      institution: 'North Maharashtra University',
      degree: 'Bachelor of Science (B.Sc.) in Information Technology',
      graduated: 'June 2024',
      cgpa: '7.92 CGPA',
      focus: [
        'Core Java & Object-Oriented Programming',
        'Relational Database Management Systems',
        'Web & Enterprise Application Development',
      ],
    },
  ] as EducationItem[],
};

