'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from '@/components/motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { User, Mail, Phone, MapPin, Edit, Plus, Trash2, Upload, Download, Save, X, Briefcase, GraduationCap, Award, FileText, Camera } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { ProfileSkeleton } from '@/components/ui/loading-skeleton'
import { useAuth } from '@/lib/auth-context'
import { profileSchema, experienceSchema, educationSchema, ProfileFormData, ExperienceFormData, EducationFormData } from '@/lib/validations'
import { Experience, Education } from '@/lib/types'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [showExperienceDialog, setShowExperienceDialog] = useState(false)
  const [showEducationDialog, setShowEducationDialog] = useState(false)
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null)
  const [editingEducation, setEditingEducation] = useState<Education | null>(null)

  // Profile form
  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      location: user?.location || '',
      bio: user?.bio || '',
      headline: user?.headline || '',
      currentPosition: user?.currentPosition || '',
      website: user?.website || '',
      linkedin: user?.linkedin || '',
      github: user?.github || '',
      openToWork: user?.openToWork ?? true,
      expectedSalary: user?.expectedSalary || '',
      skills: user?.skills || []
    }
  })

  // Experience form
  const experienceForm = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSchema) as any,
    defaultValues: {
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      current: false
    }
  })

  // Education form
  const educationForm = useForm<EducationFormData>({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: ''
    }
  })

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role === 'hr') {
      router.push('/hr/dashboard')
      return
    }

    // Reset forms with user data
    profileForm.reset({
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      location: user.location || '',
      bio: user.bio || '',
      headline: user.headline || '',
      currentPosition: user.currentPosition || '',
      website: user.website || '',
      linkedin: user.linkedin || '',
      github: user.github || '',
      openToWork: user.openToWork ?? true,
      expectedSalary: user.expectedSalary || '',
      skills: user.skills || []
    })

    setIsLoading(false)
  }, [user, router, profileForm])

  const onProfileSubmit = async (data: ProfileFormData) => {
    try {
      updateProfile(data)
      setIsEditing(false)
  // Notification removed
    } catch (error) {
  // Notification removed
    }
  }

  const onExperienceSubmit: (data: ExperienceFormData) => Promise<void> = async (data) => {
    try {
      const newExperience: Experience = {
        id: editingExperience?.id || Date.now().toString(),
        ...data
      }

      let updatedExperience = user?.experience || []
      
      if (editingExperience) {
        updatedExperience = updatedExperience.map(exp => 
          exp.id === editingExperience.id ? newExperience : exp
        )
      } else {
        updatedExperience = [...updatedExperience, newExperience]
      }

      updateProfile({ experience: updatedExperience })
      setShowExperienceDialog(false)
      setEditingExperience(null)
      experienceForm.reset()
      
  // Notification removed
    } catch (error) {
  // Notification removed
    }
  }

  const onEducationSubmit = async (data: EducationFormData) => {
    try {
      const newEducation: Education = {
        id: editingEducation?.id || Date.now().toString(),
        ...data
      }

      let updatedEducation = user?.education || []
      
      if (editingEducation) {
        updatedEducation = updatedEducation.map(edu => 
          edu.id === editingEducation.id ? newEducation : edu
        )
      } else {
        updatedEducation = [...updatedEducation, newEducation]
      }

      updateProfile({ education: updatedEducation })
      setShowEducationDialog(false)
      setEditingEducation(null)
      educationForm.reset()
      
  // Notification removed
    } catch (error) {
  // Notification removed
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !user?.skills?.includes(newSkill.trim())) {
      const updatedSkills = [...(user?.skills || []), newSkill.trim()]
      updateProfile({ skills: updatedSkills })
      profileForm.setValue('skills', updatedSkills)
      setNewSkill('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    const updatedSkills = user?.skills?.filter(skill => skill !== skillToRemove) || []
    updateProfile({ skills: updatedSkills })
    profileForm.setValue('skills', updatedSkills)
  }

  const deleteExperience = (id: string) => {
    const updatedExperience = user?.experience?.filter(exp => exp.id !== id) || []
    updateProfile({ experience: updatedExperience })
  // Notification removed
  }

  const deleteEducation = (id: string) => {
    const updatedEducation = user?.education?.filter(edu => edu.id !== id) || []
    updateProfile({ education: updatedEducation })
  // Notification removed
  }

  const editExperience = (experience: Experience) => {
    setEditingExperience(experience)
    experienceForm.reset(experience)
    setShowExperienceDialog(true)
  }

  const editEducation = (education: Education) => {
    setEditingEducation(education)
    educationForm.reset(education)
    setShowEducationDialog(true)
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  if (!user || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <ProfileSkeleton />
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold mb-2">Profil Saya</h1>
            <p className="text-muted-foreground">
              Kelola informasi profil dan portfolio Anda
            </p>
          </motion.div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile">Profil</TabsTrigger>
              <TabsTrigger value="experience">Pengalaman</TabsTrigger>
              <TabsTrigger value="education">Pendidikan</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Informasi Pribadi</CardTitle>
                          <CardDescription>
                            Kelola informasi dasar profil Anda
                          </CardDescription>
                        </div>
                        <Button
                          variant={isEditing ? "outline" : "default"}
                          onClick={() => setIsEditing(!isEditing)}
                        >
                          {isEditing ? (
                            <>
                              <X className="h-4 w-4 mr-2" />
                              Batal
                            </>
                          ) : (
                            <>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Profil
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {isEditing ? (
                        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                          {/* Avatar Section */}
                          <div className="flex items-center space-x-6">
                            <div className="relative">
                              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                                {user.avatar ? (
                                  <img 
                                    src={user.avatar || "/placeholder.svg"} 
                                    alt={user.name}
                                    className="w-24 h-24 rounded-full object-cover"
                                  />
                                ) : (
                                  getInitials(user.name)
                                )}
                              </div>
                              <Button
                                type="button"
                                size="icon"
                                className="absolute -bottom-2 -right-2 rounded-full"
                              >
                                <Camera className="h-4 w-4" />
                              </Button>
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold">{user.name}</h3>
                              <p className="text-muted-foreground">Pencari Kerja</p>
                              <Button variant="outline" size="sm" className="mt-2">
                                <Upload className="h-4 w-4 mr-2" />
                                Upload Foto
                              </Button>
                            </div>
                          </div>

                          <Separator />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 md:col-span-2">
                              <Label htmlFor="headline">Headline</Label>
                              <Input id="headline" placeholder="Contoh: Frontend Engineer | React | TypeScript" {...profileForm.register('headline')} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="name">Nama Lengkap</Label>
                              <Input
                                id="name"
                                {...profileForm.register('name')}
                              />
                              {profileForm.formState.errors.name && (
                                <p className="text-sm text-destructive">
                                  {profileForm.formState.errors.name.message}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input
                                id="email"
                                type="email"
                                {...profileForm.register('email')}
                              />
                              {profileForm.formState.errors.email && (
                                <p className="text-sm text-destructive">
                                  {profileForm.formState.errors.email.message}
                                </p>
                              )}
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="currentPosition">Posisi Saat Ini</Label>
                              <Input id="currentPosition" placeholder="Contoh: Frontend Engineer di PT Maju Jaya" {...profileForm.register('currentPosition')} />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="phone">Nomor Telepon</Label>
                              <Input
                                id="phone"
                                {...profileForm.register('phone')}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor="location">Lokasi</Label>
                              <Input
                                id="location"
                                {...profileForm.register('location')}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea
                              id="bio"
                              rows={4}
                              placeholder="Ceritakan tentang diri Anda..."
                              {...profileForm.register('bio')}
                            />
                          </div>

                          {/* Links and Availability */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <Label htmlFor="website">Website</Label>
                              <Input id="website" placeholder="https://example.com" {...profileForm.register('website')} />
                              {profileForm.formState.errors.website && (
                                <p className="text-sm text-destructive">{profileForm.formState.errors.website.message as any}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="linkedin">LinkedIn</Label>
                              <Input id="linkedin" placeholder="https://linkedin.com/in/username" {...profileForm.register('linkedin')} />
                              {profileForm.formState.errors.linkedin && (
                                <p className="text-sm text-destructive">{profileForm.formState.errors.linkedin.message as any}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="github">GitHub</Label>
                              <Input id="github" placeholder="https://github.com/username" {...profileForm.register('github')} />
                              {profileForm.formState.errors.github && (
                                <p className="text-sm text-destructive">{profileForm.formState.errors.github.message as any}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="expectedSalary">Ekspektasi Gaji</Label>
                              <Input id="expectedSalary" placeholder="Contoh: Rp 12-18jt/bulan" {...profileForm.register('expectedSalary')} />
                            </div>
                          </div>

                          {/* Skills Section */}
                          <div className="space-y-4">
                            <Label>Keahlian</Label>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {user.skills?.map((skill) => (
                                <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                                  {skill}
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                                    onClick={() => removeSkill(skill)}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </Badge>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Tambah keahlian baru"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                              />
                              <Button type="button" onClick={addSkill}>
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
                              Batal
                            </Button>
                            <Button type="submit">
                              <Save className="h-4 w-4 mr-2" />
                              Simpan Perubahan
                            </Button>
                          </div>
                        </form>
                      ) : (
                        <div className="space-y-6">
                          {/* Avatar Section */}
                          <div className="flex items-center space-x-6">
                            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                              {user.avatar ? (
                                <img 
                                  src={user.avatar || "/placeholder.svg"} 
                                  alt={user.name}
                                  className="w-24 h-24 rounded-full object-cover"
                                />
                              ) : (
                                getInitials(user.name)
                              )}
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold">{user.name}</h3>
                              <p className="text-muted-foreground">Pencari Kerja</p>
                              <Badge variant="secondary" className="mt-2">
                                Profil {user.experience?.length ? 'Lengkap' : 'Belum Lengkap'}
                              </Badge>
                            </div>
                          </div>

                          <Separator />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-muted-foreground" />
                                <div>
                                  <p className="text-sm font-medium">Email</p>
                                  <p className="text-sm text-muted-foreground">{user.email}</p>
                                </div>
                              </div>

                              {user.phone && (
                                <div className="flex items-center space-x-3">
                                  <Phone className="h-5 w-5 text-muted-foreground" />
                                  <div>
                                    <p className="text-sm font-medium">Telepon</p>
                                    <p className="text-sm text-muted-foreground">{user.phone}</p>
                                  </div>
                                </div>
                              )}

                              {user.location && (
                                <div className="flex items-center space-x-3">
                                  <MapPin className="h-5 w-5 text-muted-foreground" />
                                  <div>
                                    <p className="text-sm font-medium">Lokasi</p>
                                    <p className="text-sm text-muted-foreground">{user.location}</p>
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="space-y-4">
                              {user.bio && (
                                <div>
                                  <p className="text-sm font-medium mb-2">Bio</p>
                                  <p className="text-sm text-muted-foreground">{user.bio}</p>
                                </div>
                              )}

                              {user.skills && user.skills.length > 0 && (
                                <div>
                                  <p className="text-sm font-medium mb-2">Keahlian</p>
                                  <div className="flex flex-wrap gap-2">
                                    {user.skills.map((skill) => (
                                      <Badge key={skill} variant="secondary">
                                        {skill}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="experience" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Pengalaman Kerja</CardTitle>
                      <CardDescription>
                        Tambahkan pengalaman kerja Anda
                      </CardDescription>
                    </div>
                    <Dialog open={showExperienceDialog} onOpenChange={setShowExperienceDialog}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Tambah Pengalaman
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle>
                            {editingExperience ? 'Edit Pengalaman' : 'Tambah Pengalaman'}
                          </DialogTitle>
                          <DialogDescription>
                            Masukkan detail pengalaman kerja Anda
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={(experienceForm.handleSubmit as any)(onExperienceSubmit)} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="company">Perusahaan</Label>
                              <Input
                                id="company"
                                {...experienceForm.register('company')}
                              />
                              {experienceForm.formState.errors.company && (
                                <p className="text-sm text-destructive">
                                  {experienceForm.formState.errors.company.message}
                                </p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="position">Posisi</Label>
                              <Input
                                id="position"
                                {...experienceForm.register('position')}
                              />
                              {experienceForm.formState.errors.position && (
                                <p className="text-sm text-destructive">
                                  {experienceForm.formState.errors.position.message}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="startDate">Tanggal Mulai</Label>
                              <Input
                                id="startDate"
                                type="month"
                                {...experienceForm.register('startDate')}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="endDate">Tanggal Selesai</Label>
                              <Input
                                id="endDate"
                                type="month"
                                {...experienceForm.register('endDate')}
                                disabled={experienceForm.watch('current')}
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="current"
                              {...experienceForm.register('current')}
                              className="rounded"
                            />
                            <Label htmlFor="current">Saat ini bekerja di sini</Label>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="description">Deskripsi</Label>
                            <Textarea
                              id="description"
                              rows={4}
                              placeholder="Jelaskan tanggung jawab dan pencapaian Anda..."
                              {...experienceForm.register('description')}
                            />
                            {experienceForm.formState.errors.description && (
                              <p className="text-sm text-destructive">
                                {experienceForm.formState.errors.description.message}
                              </p>
                            )}
                          </div>

                          <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => {
                              setShowExperienceDialog(false)
                              setEditingExperience(null)
                              experienceForm.reset()
                            }}>
                              Batal
                            </Button>
                            <Button type="submit">
                              {editingExperience ? 'Update' : 'Simpan'}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {user.experience && user.experience.length > 0 ? (
                    <div className="space-y-6">
                      {user.experience.map((exp, index) => (
                        <motion.div
                          key={exp.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border rounded-lg p-4"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Briefcase className="h-6 w-6 text-primary" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{exp.position}</h3>
                                <p className="text-muted-foreground">{exp.company}</p>
                                <div className="text-sm text-muted-foreground">
                                  {exp.startDate} - {exp.current ? 'Sekarang' : exp.endDate}
                                  {exp.current && (
                                    <Badge variant="secondary" className="ml-2">
                                      Saat ini
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm mt-2">{exp.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => editExperience(exp)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => deleteExperience(exp.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Belum ada pengalaman kerja</h3>
                      <p className="text-muted-foreground mb-4">
                        Tambahkan pengalaman kerja untuk memperkuat profil Anda
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="education" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Pendidikan</CardTitle>
                      <CardDescription>
                        Tambahkan riwayat pendidikan Anda
                      </CardDescription>
                    </div>
                    <Dialog open={showEducationDialog} onOpenChange={setShowEducationDialog}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Tambah Pendidikan
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle>
                            {editingEducation ? 'Edit Pendidikan' : 'Tambah Pendidikan'}
                          </DialogTitle>
                          <DialogDescription>
                            Masukkan detail pendidikan Anda
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={educationForm.handleSubmit(onEducationSubmit)} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="institution">Institusi</Label>
                            <Input
                              id="institution"
                              {...educationForm.register('institution')}
                            />
                            {educationForm.formState.errors.institution && (
                              <p className="text-sm text-destructive">
                                {educationForm.formState.errors.institution.message}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="degree">Gelar</Label>
                              <Input
                                id="degree"
                                {...educationForm.register('degree')}
                              />
                              {educationForm.formState.errors.degree && (
                                <p className="text-sm text-destructive">
                                  {educationForm.formState.errors.degree.message}
                                </p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="field">Bidang Studi</Label>
                              <Input
                                id="field"
                                {...educationForm.register('field')}
                              />
                              {educationForm.formState.errors.field && (
                                <p className="text-sm text-destructive">
                                  {educationForm.formState.errors.field.message}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="startDate">Tahun Mulai</Label>
                              <Input
                                id="startDate"
                                type="month"
                                {...educationForm.register('startDate')}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="endDate">Tahun Selesai</Label>
                              <Input
                                id="endDate"
                                type="month"
                                {...educationForm.register('endDate')}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="gpa">IPK (Opsional)</Label>
                              <Input
                                id="gpa"
                                placeholder="3.50"
                                {...educationForm.register('gpa')}
                              />
                            </div>
                          </div>

                          <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => {
                              setShowEducationDialog(false)
                              setEditingEducation(null)
                              educationForm.reset()
                            }}>
                              Batal
                            </Button>
                            <Button type="submit">
                              {editingEducation ? 'Update' : 'Simpan'}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {user.education && user.education.length > 0 ? (
                    <div className="space-y-6">
                      {user.education.map((edu, index) => (
                        <motion.div
                          key={edu.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border rounded-lg p-4"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <GraduationCap className="h-6 w-6 text-primary" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{edu.degree}</h3>
                                <p className="text-muted-foreground">{edu.institution}</p>
                                <div className="text-sm text-muted-foreground">
                                  {edu.field} • {edu.startDate} - {edu.endDate}
                                  {edu.gpa && (
                                    <div className="ml-2 inline-block">
                                      <Badge variant="secondary">IPK: {edu.gpa}</Badge>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => editEducation(edu)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => deleteEducation(edu.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Belum ada riwayat pendidikan</h3>
                      <p className="text-muted-foreground mb-4">
                        Tambahkan riwayat pendidikan untuk melengkapi profil Anda
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="portfolio" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio & Dokumen</CardTitle>
                  <CardDescription>
                    Upload CV, portfolio, dan dokumen pendukung lainnya
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* CV Section */}
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-8 w-8 text-primary" />
                        <div>
                          <h3 className="font-semibold">Curriculum Vitae (CV)</h3>
                          <p className="text-sm text-muted-foreground">
                            Upload CV terbaru Anda dalam format PDF
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload CV
                        </Button>
                        {user.cvUrl && (
                          <Button variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                    {user.cvUrl ? (
                      <div className="bg-muted/50 p-3 rounded-md">
                        <p className="text-sm">CV berhasil diupload</p>
                        <p className="text-xs text-muted-foreground">
                          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-muted/50 p-3 rounded-md text-center">
                        <p className="text-sm text-muted-foreground">
                          Belum ada CV yang diupload
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Portfolio Section */}
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Award className="h-8 w-8 text-primary" />
                        <div>
                          <h3 className="font-semibold">Portfolio</h3>
                          <p className="text-sm text-muted-foreground">
                            Showcase karya dan proyek terbaik Anda
                          </p>
                        </div>
                      </div>
                      <Button variant="outline">
                        <Plus className="h-4 w-4 mr-2" />
                        Tambah Portfolio
                      </Button>
                    </div>
                    <div className="bg-muted/50 p-8 rounded-md text-center">
                      <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">
                        Belum ada portfolio yang ditambahkan
                      </p>
                    </div>
                  </div>

                  {/* Certificates Section */}
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Award className="h-8 w-8 text-primary" />
                        <div>
                          <h3 className="font-semibold">Sertifikat</h3>
                          <p className="text-sm text-muted-foreground">
                            Upload sertifikat dan penghargaan yang Anda miliki
                          </p>
                        </div>
                      </div>
                      <Button variant="outline">
                        <Plus className="h-4 w-4 mr-2" />
                        Tambah Sertifikat
                      </Button>
                    </div>
                    <div className="bg-muted/50 p-8 rounded-md text-center">
                      <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-sm text-muted-foreground">
                        Belum ada sertifikat yang ditambahkan
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </PageTransition>
  )
}
