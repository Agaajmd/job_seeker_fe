import { User, Job, Application } from './types'

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john@example.com',
    name: 'John Doe',
    role: 'user',
    avatar: '/placeholder.svg?height=100&width=100',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    bio: 'Experienced software developer with 5+ years in web development. Passionate about creating scalable applications and learning new technologies.',
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'AWS'],
    experience: [
      {
        id: '1',
        company: 'Tech Corp Indonesia',
        position: 'Senior Frontend Developer',
        startDate: '2021-01',
        endDate: '2023-12',
        description: 'Led frontend development team of 5 developers. Built scalable React applications serving 100k+ users. Implemented modern development practices and mentored junior developers.',
        current: false
      },
      {
        id: '2',
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        startDate: '2019-06',
        endDate: '2020-12',
        description: 'Developed full-stack web applications using React and Node.js. Collaborated with design team to implement responsive UI/UX. Optimized application performance and database queries.',
        current: false
      }
    ],
    education: [
      {
        id: '1',
        institution: 'Universitas Indonesia',
        degree: 'Bachelor of Computer Science',
        field: 'Computer Science',
        startDate: '2016-08',
        endDate: '2020-07',
        gpa: '3.8'
      }
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    email: 'hr@techcorp.com',
    name: 'Sarah Wilson',
    role: 'hr',
    avatar: '/placeholder.svg?height=100&width=100',
    phone: '+62 821-9876-5432',
    location: 'Jakarta, Indonesia',
    bio: 'HR Manager with 8+ years experience in talent acquisition and employee development.',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '3',
    email: 'jane@example.com',
    name: 'Jane Smith',
    role: 'user',
    avatar: '/placeholder.svg?height=100&width=100',
    phone: '+62 813-2468-1357',
    location: 'Bandung, Indonesia',
    bio: 'Creative UI/UX Designer with passion for user-centered design and modern interfaces.',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'HTML/CSS'],
    experience: [
      {
        id: '3',
        company: 'Design Studio',
        position: 'Senior UI/UX Designer',
        startDate: '2020-03',
        description: 'Lead designer for mobile and web applications. Conducted user research and created design systems.',
        current: true
      }
    ],
    education: [
      {
        id: '2',
        institution: 'Institut Teknologi Bandung',
        degree: 'Bachelor of Visual Communication Design',
        field: 'Visual Communication Design',
        startDate: '2016-08',
        endDate: '2020-07',
        gpa: '3.9'
      }
    ],
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-16T14:20:00Z'
  }
]

export const jobCategories = [
  'Technology',
  'Marketing',
  'Design',
  'Sales',
  'Finance',
  'Healthcare',
  'Education',
  'Engineering',
  'Human Resources',
  'Operations'
]

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Indonesia',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Jakarta, Indonesia',
    type: 'full-time',
    category: 'Technology',
    salary: {
      min: 15000000,
      max: 25000000,
      currency: 'IDR'
    },
    description: 'We are looking for a Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing web applications using modern JavaScript frameworks. This role offers excellent growth opportunities and the chance to work on cutting-edge projects that impact millions of users.',
    requirements: [
      '5+ years of experience in frontend development',
      'Expert knowledge of React.js and TypeScript',
      'Experience with state management (Redux, Zustand)',
      'Familiarity with modern build tools (Webpack, Vite)',
      'Strong understanding of responsive design principles',
      'Experience with testing frameworks (Jest, Cypress)',
      'Knowledge of performance optimization techniques'
    ],
    benefits: [
      'Competitive salary with performance bonuses',
      'Comprehensive health insurance',
      'Flexible working hours and remote work options',
      'Professional development budget (10 juta/year)',
      'Modern office with latest equipment',
      'Team building and company retreats',
      'Stock options for senior positions'
    ],
    deadline: '2024-02-15',
    postedDate: '2024-01-15',
    status: 'active',
    hrId: '2',
    views: 1250
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    company: 'Design Studio',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Bandung, Indonesia',
    type: 'full-time',
    category: 'Design',
    salary: {
      min: 8000000,
      max: 15000000,
      currency: 'IDR'
    },
    description: 'Join our creative team as a UI/UX Designer. You will be responsible for creating intuitive and visually appealing user interfaces for web and mobile applications. Work with cross-functional teams to deliver exceptional user experiences.',
    requirements: [
      '3+ years of experience in UI/UX design',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio showcasing web and mobile designs',
      'Understanding of user-centered design principles',
      'Experience with prototyping and user testing',
      'Knowledge of design systems and component libraries',
      'Basic understanding of HTML/CSS'
    ],
    benefits: [
      'Creative and inspiring work environment',
      'Latest design tools and software licenses',
      'Flexible working arrangements',
      'Health insurance and wellness programs',
      'Annual design conference attendance',
      'Team building activities and workshops',
      'Performance-based annual bonus'
    ],
    deadline: '2024-02-20',
    postedDate: '2024-01-18',
    status: 'active',
    hrId: '2',
    views: 890
  },
  {
    id: '3',
    title: 'Backend Developer',
    company: 'StartupXYZ',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Surabaya, Indonesia',
    type: 'full-time',
    category: 'Technology',
    salary: {
      min: 12000000,
      max: 20000000,
      currency: 'IDR'
    },
    description: 'We are seeking a talented Backend Developer to build and maintain our server-side applications. You will work with cutting-edge technologies in a fast-paced startup environment and have the opportunity to shape our technical architecture.',
    requirements: [
      '3+ years of backend development experience',
      'Strong knowledge of Node.js or Python',
      'Experience with databases (PostgreSQL, MongoDB)',
      'Familiarity with cloud platforms (AWS, GCP)',
      'Understanding of microservices architecture',
      'Experience with API design and development',
      'Knowledge of containerization (Docker, Kubernetes)'
    ],
    benefits: [
      'Startup equity options',
      'Flexible working arrangements',
      'Learning and development opportunities',
      'Modern office space with gaming area',
      'Free meals and premium snacks',
      'Health insurance and dental coverage',
      'Annual team retreats and events'
    ],
    deadline: '2024-02-25',
    postedDate: '2024-01-20',
    status: 'active',
    hrId: '2',
    views: 675
  },
  {
    id: '4',
    title: 'Digital Marketing Specialist',
    company: 'Marketing Pro',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Jakarta, Indonesia',
    type: 'full-time',
    category: 'Marketing',
    salary: {
      min: 7000000,
      max: 12000000,
      currency: 'IDR'
    },
    description: 'Looking for a creative Digital Marketing Specialist to develop and execute comprehensive digital marketing strategies. You will manage multiple campaigns across various digital channels and analyze performance metrics.',
    requirements: [
      '2+ years of digital marketing experience',
      'Proficiency in Google Ads and Facebook Ads',
      'Experience with SEO and content marketing',
      'Knowledge of analytics tools (Google Analytics, etc.)',
      'Strong copywriting and communication skills',
      'Understanding of social media marketing',
      'Experience with email marketing platforms'
    ],
    benefits: [
      'Performance-based bonuses',
      'Health and dental insurance',
      'Professional development courses',
      'Flexible working hours',
      'Modern office in central Jakarta',
      'Team lunch every Friday',
      'Annual marketing conference tickets'
    ],
    deadline: '2024-03-01',
    postedDate: '2024-01-22',
    status: 'active',
    hrId: '2',
    views: 445
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'DataTech Solutions',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Jakarta, Indonesia',
    type: 'full-time',
    category: 'Technology',
    salary: {
      min: 18000000,
      max: 30000000,
      currency: 'IDR'
    },
    description: 'Join our data science team to extract insights from complex datasets and build predictive models. You will work on machine learning projects that drive business decisions and create value for our clients.',
    requirements: [
      '4+ years of data science experience',
      'Strong knowledge of Python and R',
      'Experience with machine learning frameworks',
      'Proficiency in SQL and database management',
      'Knowledge of statistical analysis and modeling',
      'Experience with data visualization tools',
      'Understanding of big data technologies'
    ],
    benefits: [
      'Highly competitive salary',
      'Stock options and profit sharing',
      'Comprehensive health benefits',
      'Remote work flexibility',
      'Conference and training budget',
      'State-of-the-art equipment',
      'Research and development time'
    ],
    deadline: '2024-03-10',
    postedDate: '2024-01-25',
    status: 'active',
    hrId: '2',
    views: 320
  },
  {
    id: '6',
    title: 'Product Manager',
    company: 'InnovateCorp',
    companyLogo: '/placeholder.svg?height=60&width=60',
    location: 'Jakarta, Indonesia',
    type: 'full-time',
    category: 'Operations',
    salary: {
      min: 20000000,
      max: 35000000,
      currency: 'IDR'
    },
    description: 'We are looking for an experienced Product Manager to lead our product development initiatives. You will work closely with engineering, design, and business teams to deliver products that delight our customers.',
    requirements: [
      '5+ years of product management experience',
      'Strong analytical and problem-solving skills',
      'Experience with agile development methodologies',
      'Knowledge of user research and data analysis',
      'Excellent communication and leadership skills',
      'Experience with product management tools',
      'Technical background preferred'
    ],
    benefits: [
      'Executive-level compensation package',
      'Equity participation program',
      'Premium health and wellness benefits',
      'Flexible PTO policy',
      'Professional coaching and mentorship',
      'Innovation and experimentation budget',
      'Leadership development programs'
    ],
    deadline: '2024-03-15',
    postedDate: '2024-01-28',
    status: 'active',
    hrId: '2',
    views: 280
  }
]

export const mockApplications: Application[] = [
  {
    id: '1',
    jobId: '1',
    userId: '1',
    status: 'reviewing',
    appliedDate: '2024-01-16',
    coverLetter: 'I am very interested in this Senior Frontend Developer position and believe my 5+ years of experience with React and TypeScript aligns perfectly with your requirements. I have successfully led frontend teams and delivered scalable applications that serve thousands of users.',
    reviewedAt: '2024-01-18',
    reviewedBy: '2'
  },
  {
    id: '2',
    jobId: '2',
    userId: '3',
    status: 'accepted',
    appliedDate: '2024-01-19',
    coverLetter: 'As a passionate UI/UX designer with 4+ years of experience, I am excited about the opportunity to join Design Studio. My portfolio demonstrates my ability to create user-centered designs that balance aesthetics with functionality.',
    reviewedAt: '2024-01-21',
    reviewedBy: '2',
    notes: 'Excellent portfolio and strong design thinking skills. Great fit for our team.'
  },
  {
    id: '3',
    jobId: '3',
    userId: '1',
    status: 'applied',
    appliedDate: '2024-01-22',
    coverLetter: 'I am interested in the Backend Developer position at StartupXYZ. My experience with Node.js, PostgreSQL, and cloud platforms makes me a strong candidate for this role.'
  }
]

// Helper functions
export const getJobById = (id: string): Job | undefined => {
  return mockJobs.find(job => job.id === id)
}

export const getApplicationsByUserId = (userId: string): Application[] => {
  return mockApplications.filter(app => app.userId === userId)
}

export const getApplicationsByJobId = (jobId: string): Application[] => {
  return mockApplications.filter(app => app.jobId === jobId)
}

export const getJobsByHrId = (hrId: string): Job[] => {
  return mockJobs.filter(job => job.hrId === hrId)
}
