import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
  role: z.enum(['user', 'hr']).default('user')
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  location: z.string().optional(),
  role: z.enum(['user', 'hr']).default('user')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
})

export const profileSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional(),
  skills: z.array(z.string()).optional()
})

export const jobSchema = z.object({
  title: z.string().min(3, 'Judul minimal 3 karakter'),
  company: z.string().min(2, 'Nama perusahaan minimal 2 karakter'),
  location: z.string().min(2, 'Lokasi minimal 2 karakter'),
  type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  category: z.string().min(2, 'Kategori wajib dipilih'),
  salaryMin: z.number().min(0, 'Gaji minimal harus positif'),
  salaryMax: z.number().min(0, 'Gaji maksimal harus positif'),
  description: z.string().min(50, 'Deskripsi minimal 50 karakter'),
  requirements: z.array(z.string()).min(1, 'Minimal 1 persyaratan'),
  benefits: z.array(z.string()).min(1, 'Minimal 1 benefit'),
  deadline: z.string().min(1, 'Deadline wajib diisi'),
  status: z.enum(['active', 'inactive']).default('active')
}).refine((data) => data.salaryMax >= data.salaryMin, {
  message: "Gaji maksimal harus lebih besar dari minimal",
  path: ["salaryMax"],
})

export const experienceSchema = z.object({
  company: z.string().min(2, 'Nama perusahaan minimal 2 karakter'),
  position: z.string().min(2, 'Posisi minimal 2 karakter'),
  startDate: z.string().min(1, 'Tanggal mulai wajib diisi'),
  endDate: z.string().optional(),
  description: z.string().min(10, 'Deskripsi minimal 10 karakter'),
  current: z.boolean().default(false)
})

export const educationSchema = z.object({
  institution: z.string().min(2, 'Nama institusi minimal 2 karakter'),
  degree: z.string().min(2, 'Gelar minimal 2 karakter'),
  field: z.string().min(2, 'Bidang studi minimal 2 karakter'),
  startDate: z.string().min(1, 'Tanggal mulai wajib diisi'),
  endDate: z.string().min(1, 'Tanggal selesai wajib diisi'),
  gpa: z.string().optional()
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type ProfileFormData = z.infer<typeof profileSchema>
export type JobFormData = z.infer<typeof jobSchema>
export type ExperienceFormData = z.infer<typeof experienceSchema>
export type EducationFormData = z.infer<typeof educationSchema>
