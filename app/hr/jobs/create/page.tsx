'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Save, Plus, X, Briefcase, Building, MapPin, DollarSign, Calendar, FileText, Users, Star } from 'lucide-react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/use-toast'
import { jobSchema, JobFormData } from '@/lib/validations'
import { mockJobs, jobCategories } from '@/lib/mock-data'
import { Job } from '@/lib/types'

const jobTypes = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Kontrak' },
  { value: 'internship', label: 'Magang' }
]

export default function CreateJobPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newRequirement, setNewRequirement] = useState('')
  const [newBenefit, setNewBenefit] = useState('')

  const form = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: '',
      company: '',
      location: '',
      type: 'full-time',
      category: '',
      salaryMin: 0,
      salaryMax: 0,
      description: '',
      requirements: [],
      benefits: [],
      deadline: '',
      status: 'active'
    }
  })

  const { fields: requirementFields, append: appendRequirement, remove: removeRequirement } = useFieldArray({
    control: form.control,
    name: 'requirements'
  })

  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = useFieldArray({
    control: form.control,
    name: 'benefits'
  })

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role !== 'hr') {
      router.push('/dashboard')
      return
    }

    // Set default company name if available
    if (user.name) {
      form.setValue('company', user.name)
    }
  }, [user, router, form])

  const onSubmit = async (data: JobFormData) => {
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      const newJob: Job = {
        id: Date.now().toString(),
        title: data.title,
        company: data.company,
        location: data.location,
        type: data.type,
        category: data.category,
        salary: {
          min: data.salaryMin,
          max: data.salaryMax,
          currency: 'IDR'
        },
        description: data.description,
        requirements: data.requirements,
        benefits: data.benefits,
        deadline: data.deadline,
        postedDate: new Date().toISOString().split('T')[0],
        status: data.status,
        hrId: user!.id,
        views: 0
      }

      // Add to mock data
      mockJobs.push(newJob)

      toast({
        title: "Lowongan berhasil dibuat",
        description: "Lowongan kerja telah dipublikasikan dan dapat dilihat oleh pencari kerja.",
      })

      router.push('/hr/dashboard')
    } catch (error) {
      toast({
        title: "Gagal membuat lowongan",
        description: "Terjadi kesalahan saat membuat lowongan kerja.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const addRequirement = () => {
    if (newRequirement.trim()) {
      appendRequirement(newRequirement.trim())
      setNewRequirement('')
    }
  }

  const addBenefit = () => {
    if (newBenefit.trim()) {
      appendBenefit(newBenefit.trim())
      setNewBenefit('')
    }
  }

  if (!user || user.role !== 'hr') {
    return null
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
            <Button variant="ghost" asChild className="mb-4">
              <Link href="/hr/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Dashboard
              </Link>
            </Button>
            <h1 className="text-3xl font-bold mb-2">Buat Lowongan Baru</h1>
            <p className="text-muted-foreground">
              Buat lowongan kerja untuk menarik kandidat terbaik
            </p>
          </motion.div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Basic Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Briefcase className="h-5 w-5" />
                        Informasi Dasar
                      </CardTitle>
                      <CardDescription>
                        Masukkan informasi dasar tentang lowongan kerja
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Judul Lowongan *</Label>
                        <Input
                          id="title"
                          placeholder="e.g. Senior Frontend Developer"
                          {...form.register('title')}
                        />
                        {form.formState.errors.title && (
                          <p className="text-sm text-destructive">
                            {form.formState.errors.title.message}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company">Nama Perusahaan *</Label>
                          <Input
                            id="company"
                            placeholder="Nama perusahaan"
                            {...form.register('company')}
                          />
                          {form.formState.errors.company && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.company.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="location">Lokasi *</Label>
                          <Input
                            id="location"
                            placeholder="e.g. Jakarta, Indonesia"
                            {...form.register('location')}
                          />
                          {form.formState.errors.location && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.location.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="type">Tipe Pekerjaan *</Label>
                          <Select onValueChange={(value) => form.setValue('type', value as any)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih tipe pekerjaan" />
                            </SelectTrigger>
                            <SelectContent>
                              {jobTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {form.formState.errors.type && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.type.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="category">Kategori *</Label>
                          <Select onValueChange={(value) => form.setValue('category', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                              {jobCategories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {form.formState.errors.category && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.category.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="deadline">Batas Lamaran *</Label>
                        <Input
                          id="deadline"
                          type="date"
                          {...form.register('deadline')}
                        />
                        {form.formState.errors.deadline && (
                          <p className="text-sm text-destructive">
                            {form.formState.errors.deadline.message}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Salary Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5" />
                        Informasi Gaji
                      </CardTitle>
                      <CardDescription>
                        Tentukan rentang gaji untuk posisi ini
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="salaryMin">Gaji Minimum (IDR) *</Label>
                          <Input
                            id="salaryMin"
                            type="number"
                            placeholder="5000000"
                            {...form.register('salaryMin', { valueAsNumber: true })}
                          />
                          {form.formState.errors.salaryMin && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.salaryMin.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="salaryMax">Gaji Maksimum (IDR) *</Label>
                          <Input
                            id="salaryMax"
                            type="number"
                            placeholder="10000000"
                            {...form.register('salaryMax', { valueAsNumber: true })}
                          />
                          {form.formState.errors.salaryMax && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.salaryMax.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Job Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Deskripsi Pekerjaan
                      </CardTitle>
                      <CardDescription>
                        Jelaskan detail pekerjaan dan tanggung jawab
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="description">Deskripsi Lengkap *</Label>
                        <Textarea
                          id="description"
                          rows={6}
                          placeholder="Jelaskan detail pekerjaan, tanggung jawab, dan ekspektasi untuk posisi ini..."
                          {...form.register('description')}
                        />
                        {form.formState.errors.description && (
                          <p className="text-sm text-destructive">
                            {form.formState.errors.description.message}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Requirements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Persyaratan
                      </CardTitle>
                      <CardDescription>
                        Tambahkan persyaratan dan kualifikasi yang dibutuhkan
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {requirementFields.map((field, index) => (
                          <div key={field.id} className="flex items-center gap-2">
                            <Input
                              {...form.register(`requirements.${index}` as const)}
                              placeholder="Masukkan persyaratan"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => removeRequirement(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Input
                          placeholder="Tambah persyaratan baru"
                          value={newRequirement}
                          onChange={(e) => setNewRequirement(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                        />
                        <Button type="button" onClick={addRequirement}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {form.formState.errors.requirements && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.requirements.message}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Benefits */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="h-5 w-5" />
                        Benefit & Fasilitas
                      </CardTitle>
                      <CardDescription>
                        Tambahkan benefit dan fasilitas yang ditawarkan
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {benefitFields.map((field, index) => (
                          <div key={field.id} className="flex items-center gap-2">
                            <Input
                              {...form.register(`benefits.${index}` as const)}
                              placeholder="Masukkan benefit"
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => removeBenefit(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Input
                          placeholder="Tambah benefit baru"
                          value={newBenefit}
                          onChange={(e) => setNewBenefit(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                        />
                        <Button type="button" onClick={addBenefit}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {form.formState.errors.benefits && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.benefits.message}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Preview Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="sticky top-4">
                    <CardHeader>
                      <CardTitle>Preview Lowongan</CardTitle>
                      <CardDescription>
                        Pratinjau bagaimana lowongan akan terlihat
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {form.watch('title') || 'Judul Lowongan'}
                          </h3>
                          <div className="flex items-center text-muted-foreground text-sm">
                            <Building className="h-4 w-4 mr-1" />
                            {form.watch('company') || 'Nama Perusahaan'}
                          </div>
                        </div>

                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2" />
                          {form.watch('location') || 'Lokasi'}
                        </div>

                        {(form.watch('salaryMin') > 0 || form.watch('salaryMax') > 0) && (
                          <div className="flex items-center text-sm text-muted-foreground">
                            <DollarSign className="h-4 w-4 mr-2" />
                            IDR {form.watch('salaryMin')?.toLocaleString()} - {form.watch('salaryMax')?.toLocaleString()}
                          </div>
                        )}

                        {form.watch('deadline') && (
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 mr-2" />
                            Deadline: {new Date(form.watch('deadline')).toLocaleDateString('id-ID')}
                          </div>
                        )}

                        {form.watch('type') && (
                          <Badge variant="secondary">
                            {jobTypes.find(t => t.value === form.watch('type'))?.label}
                          </Badge>
                        )}
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Status</h4>
                        <Select 
                          defaultValue="active"
                          onValueChange={(value) => form.setValue('status', value as 'active' | 'inactive')}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Aktif</SelectItem>
                            <SelectItem value="inactive">Tidak Aktif</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Tips Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Tips Membuat Lowongan</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p>Gunakan judul yang jelas dan spesifik</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p>Jelaskan tanggung jawab dengan detail</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p>Cantumkan persyaratan yang realistis</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p>Tawarkan benefit yang menarik</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <p>Tentukan deadline yang wajar</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>

            {/* Submit Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex justify-end space-x-4 pt-6 border-t"
            >
              <Button type="button" variant="outline" asChild>
                <Link href="/hr/dashboard">
                  Batal
                </Link>
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Publikasikan Lowongan
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </div>

        <Footer />
      </div>
    </PageTransition>
  )
}
