export interface User {
  id: string
  email: string
  name: string
  role: 'SOCIETY' | 'HRD'
  avatar?: string
  phone?: string
  location?: string
  bio?: string
  headline?: string
  currentPosition?: string
  website?: string
  linkedin?: string
  github?: string
  openToWork?: boolean
  expectedSalary?: string
  skills?: string[]
  experience?: Experience[]
  education?: Education[]
  cvUrl?: string
  createdAt: string
  updatedAt: string
}

export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate?: string
  description: string
  current: boolean
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
}

export interface Job {
  id: string
  title: string
  company: string
  companyLogo?: string
  location: string
  type: 'full-time' | 'part-time' | 'contract' | 'internship'
  category: string
  salary: {
    min: number
    max: number
    currency: string
  }
  description: string
  requirements: string[]
  benefits: string[]
  deadline: string
  postedDate: string
  status: 'active' | 'inactive'
  hrId: string
  applicants?: Application[]
  views: number
}

export interface Application {
  id: string
  jobId: string
  userId: string
  status: 'applied' | 'reviewing' | 'accepted' | 'rejected'
  appliedDate: string
  coverLetter?: string
  user?: User
  job?: Job
  reviewedAt?: string
  reviewedBy?: string
  notes?: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role?: 'user' | 'hr') => Promise<boolean>
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
  isLoading: boolean
}

export interface JobFilters {
  query?: string
  location?: string
  type?: string
  category?: string
  salaryMin?: number
  salaryMax?: number
  sortBy?: 'newest' | 'oldest' | 'salary-high' | 'salary-low'
}
