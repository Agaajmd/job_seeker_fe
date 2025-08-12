'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Briefcase, Users, Eye, Plus, Edit, Trash2, Clock, CheckCircle, XCircle, TrendingUp, Calendar, Building } from 'lucide-react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { DashboardSkeleton } from '@/components/ui/loading-skeleton'
import { useAuth } from '@/lib/auth-context'
import { mockJobs, mockApplications, getJobsByHrId, getApplicationsByJobId } from '@/lib/mock-data'
import { Job, Application } from '@/lib/types'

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

export default function HRDashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role !== 'HRD') {
      router.push('/dashboard')
      return
    }

    // Simulate loading
    setTimeout(() => {
      const hrJobs = getJobsByHrId(user.id)
      setJobs(hrJobs)
      
      // Get all applications for HR's jobs
      const allApplications = hrJobs.flatMap(job => 
        getApplicationsByJobId(job.id).map(app => ({
          ...app,
          job: job
        }))
      )
      setApplications(allApplications)
      setIsLoading(false)
    }, 1000)
  }, [user, router])

  if (!user || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <DashboardSkeleton />
        </div>
        <Footer />
      </div>
    )
  }

  const stats = [
    {
      title: 'Total Lowongan',
      value: jobs.length,
      icon: Briefcase,
      color: 'text-blue-600',
      change: '+12%'
    },
    {
      title: 'Lowongan Aktif',
      value: jobs.filter(job => job.status === 'active').length,
      icon: TrendingUp,
      color: 'text-green-600',
      change: '+8%'
    },
    {
      title: 'Total Pelamar',
      value: applications.length,
      icon: Users,
      color: 'text-purple-600',
      change: '+25%'
    },
    {
      title: 'Menunggu Review',
      value: applications.filter(app => app.status === 'applied').length,
      icon: Clock,
      color: 'text-orange-600',
      change: '+5%'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'reviewing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'accepted':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied':
        return <Clock className="h-4 w-4" />
      case 'reviewing':
        return <Eye className="h-4 w-4" />
      case 'accepted':
        return <CheckCircle className="h-4 w-4" />
      case 'rejected':
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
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
            <h1 className="text-3xl font-bold mb-2">Dashboard HR</h1>
            <p className="text-muted-foreground">
              Kelola lowongan kerja dan pelamar dengan mudah
            </p>
          </motion.div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Ringkasan</TabsTrigger>
              <TabsTrigger value="jobs">Lowongan</TabsTrigger>
              <TabsTrigger value="applications">Pelamar</TabsTrigger>
              <TabsTrigger value="analytics">Analitik</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {stats.map((stat, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">
                              {stat.title}
                            </p>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-xs text-green-600 mt-1">
                              {stat.change} dari bulan lalu
                            </p>
                          </div>
                          <stat.icon className={`h-8 w-8 ${stat.color}`} />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Jobs */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        Lowongan Terbaru
                        <Button size="sm" asChild>
                          <Link href="/hr/jobs/create">
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah
                          </Link>
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {jobs.slice(0, 3).map((job) => (
                          <div key={job.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <h4 className="font-medium">{job.title}</h4>
                              <p className="text-sm text-muted-foreground">{job.company}</p>
                              <p className="text-xs text-muted-foreground">
                                Diposting {formatDate(job.postedDate)}
                              </p>
                            </div>
                            <Badge variant={job.status === 'active' ? 'default' : 'secondary'}>
                              {job.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Recent Applications */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle>Lamaran Terbaru</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {applications.slice(0, 3).map((application) => (
                          <div key={application.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <h4 className="font-medium">{application.job?.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                Pelamar baru
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {formatDate(application.appliedDate)}
                              </p>
                            </div>
                            <Badge className={getStatusColor(application.status)}>
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(application.status)}
                                <span className="capitalize">{application.status}</span>
                              </div>
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="jobs" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Kelola Lowongan</h2>
                <Button asChild>
                  <Link href="/hr/jobs/create">
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Lowongan
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {jobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold">{job.title}</h3>
                              <Badge variant={job.status === 'active' ? 'default' : 'secondary'}>
                                {job.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center">
                                <Building className="h-4 w-4 mr-1" />
                                {job.company}
                              </div>
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                Deadline: {formatDate(job.deadline)}
                              </div>
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-1" />
                                {getApplicationsByJobId(job.id).length} pelamar
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {job.description}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/jobs/${job.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/hr/jobs/${job.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="applications" className="space-y-6">
              <h2 className="text-2xl font-bold">Kelola Pelamar</h2>

              <div className="grid grid-cols-1 gap-4">
                {applications.map((application, index) => (
                  <motion.div
                    key={application.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold">{application.job?.title}</h3>
                              <Badge className={getStatusColor(application.status)}>
                                <div className="flex items-center space-x-1">
                                  {getStatusIcon(application.status)}
                                  <span className="capitalize">{application.status}</span>
                                </div>
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                Melamar: {formatDate(application.appliedDate)}
                              </div>
                              {application.reviewedAt && (
                                <div className="flex items-center">
                                  <Eye className="h-4 w-4 mr-1" />
                                  Direview: {formatDate(application.reviewedAt)}
                                </div>
                              )}
                            </div>
                            {application.coverLetter && (
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                "{application.coverLetter}"
                              </p>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Button variant="outline" size="sm">
                              Lihat Profil
                            </Button>
                            {application.status === 'applied' && (
                              <>
                                <Button variant="outline" size="sm" className="text-green-600 hover:text-green-600">
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-600">
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <h2 className="text-2xl font-bold">Analitik & Laporan</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Performa Lowongan</CardTitle>
                    <CardDescription>
                      Statistik views dan aplikasi per lowongan
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {jobs.slice(0, 5).map((job) => (
                        <div key={job.id} className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{job.title}</p>
                            <p className="text-sm text-muted-foreground">{job.views} views</p>
                          </div>
                          <Badge variant="secondary">
                            {getApplicationsByJobId(job.id).length} aplikasi
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Status Aplikasi</CardTitle>
                    <CardDescription>
                      Distribusi status lamaran
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { status: 'applied', label: 'Baru Melamar', count: applications.filter(a => a.status === 'applied').length },
                        { status: 'reviewing', label: 'Sedang Direview', count: applications.filter(a => a.status === 'reviewing').length },
                        { status: 'accepted', label: 'Diterima', count: applications.filter(a => a.status === 'accepted').length },
                        { status: 'rejected', label: 'Ditolak', count: applications.filter(a => a.status === 'rejected').length }
                      ].map((item) => (
                        <div key={item.status} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(item.status)}
                            <span>{item.label}</span>
                          </div>
                          <Badge className={getStatusColor(item.status)}>
                            {item.count}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </PageTransition>
  )
}
