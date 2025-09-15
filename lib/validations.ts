// schemas.ts
"use client";
import Joi from "joi";

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  username: Joi.string().required(),
  password: Joi.string().min(6).required(),
});

export const registerSchema = Joi.object({
  username: Joi.string()
    .min(5)
    .max(100)
    .pattern(/^[a-z0-9._-]+$/)
    .required()
    .messages({
      "string.empty": "Username tidak boleh kosong",
      "string.min": "Username minimal harus 5 karakter",
      "string.max": "Username terlalu panjang (maksimal 100 karakter)",
      "string.pattern.base":
        "Username hanya boleh huruf kecil, angka, titik, minus, atau underscore",
    }),
  email: Joi.string().email().required().messages({
    "string.email": "Format email tidak valid",
    "string.empty": "Email tidak boleh kosong",
  }),
  password: Joi.string().min(8).required().messages({
    "string.min": "Password minimal 8 karakter",
  }),
  role: Joi.string().valid("SOCIETY", "HRD").optional(),
  address: Joi.string().required(),
  phone: Joi.string().pattern(/^\+?\d{9,15}$/).required().messages({
    "string.pattern.base": "Nomor telepon tidak valid",
  }),
  education: Joi.string().required(),
  date_of_birth: Joi.date().iso().required(),
  gender: Joi.string().valid("L", "P").required(),
  cv: Joi.string().optional(),
  photoProfile: Joi.string().optional(),
});

<<<<<<< HEAD
export const updateProfileSchema = Joi.object({
  username: Joi.string()
    .min(5)
    .max(100)
    .pattern(/^[a-z0-9._-]+$/)
    .messages({
      "string.min": "Username minimal harus 5 karakter",
      "string.max": "Username terlalu panjang (maksimal 100 karakter)",
      "string.pattern.base":
        "Username hanya boleh huruf kecil, angka, titik, minus, atau underscore",
    }),
  email: Joi.string().email().messages({
    "string.email": "Format email tidak valid",
  }),
  password: Joi.string().min(8).messages({
    "string.min": "Password minimal 8 karakter",
  }),
  role: Joi.string().valid("ADMIN", "USER", "HRD"),
  address: Joi.string().optional(),
  phone: Joi.string().pattern(/^\+?\d{9,15}$/).messages({
    "string.pattern.base": "Nomor telepon tidak valid",
  }),
  experience: Joi.string().optional(),
  education: Joi.string().optional(),
  summary: Joi.string().optional(),
  date_of_birth: Joi.date().iso().optional(),
  gender: Joi.string().valid("L", "P").optional(),
  cv: Joi.string().optional(),
  photoProfile: Joi.string().optional(),
});
=======
export const profileSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional(),
  headline: z.string().max(120, 'Headline terlalu panjang').optional(),
  currentPosition: z.string().max(120, 'Posisi terlalu panjang').optional(),
  website: z.string().url('URL tidak valid').optional().or(z.literal('')),
  linkedin: z.string().url('URL tidak valid').optional().or(z.literal('')),
  github: z.string().url('URL tidak valid').optional().or(z.literal('')),
  openToWork: z.boolean().default(true).optional(),
  expectedSalary: z.string().optional(),
  skills: z.array(z.string()).optional()
})
>>>>>>> 749161f (add companies and about)

export const getUserSchema = Joi.object({
  search: Joi.string().optional(),
  role: Joi.string().valid("SOCIETY", "HRD").required(),
  periode: Joi.number().integer().min(2024).max(new Date().getFullYear()).required(),
  page: Joi.number().integer().positive().default(1),
  quantity: Joi.number().integer().positive().required(),
});

export const getProfileSchema = Joi.object({
  id: Joi.string().required(),
});

export const deleteProfileSchema = Joi.object({
  id: Joi.string().optional().messages({
    "string.uuid": "ID tidak valid",
  }),
});
