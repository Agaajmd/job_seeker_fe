'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { MapPin, Calendar, DollarSign, Building, Clock, Users, CheckCircle, ArrowLeft, Briefcase, Star } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { mockJobs, mockApplications } from '@/lib/mock-data'
import { Job, Application } from '@/lib/types'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/use-toast'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [job, setJob] = useState<Job | null>(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [hasApplied, setHasApplied] = useState(false)
  const [isApplying, setIsApplying] = useState(false)

  useEffect(() => {
    const jobId = params.id as string
    const foundJob = mockJobs.find(j => j.id === jobId)
    setJob(foundJob || null)

    // Check if user has already applied
    if (user) {
      const existingApplication = mockApplications.find(
        app => app.jobId === jobId && app.userId === user.id
      )
      setHasApplied(!!existingApplication)
    }
  }, [params.id, user])

  const formatSalary = (min: number, max: number, currency: string) => {
    const formatNumber = (num: number) => {
      return new Intl.NumberFormat('id-ID').format(num)
    }
    return `${currency} ${formatNumber(min)} - ${formatNumber(max)}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full-time':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'part-time':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'contract':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
      case 'internship':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const handleApply = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    if (user.role === 'hr') {
      toast({
        title: "Access Denied",
        description: "HR accounts cannot apply for jobs.",
        variant: "destructive"
      })
      return
    }

    setIsApplying(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newApplication: Application = {
      id: Date.now().toString(),
      jobId: job!.id,
      userId: user.id,
      status: 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
      coverLetter: coverLetter || undefined
    }

    mockApplications.push(newApplication)
    setHasApplied(true)
    setIsApplying(false)
    setCoverLetter('')

    toast({
      title: "Application Submitted!",
      description: "Your application has been sent successfully.",
    })
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
          <p className="text-muted-foreground mb-8">The job you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/jobs">Browse All Jobs</Link>
          </Button>
        </div>
        <Footer />
      </div>
    )
  }

  const isExpired = new Date(job.deadline) < new Date()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card className="animate-fade-in">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={job.companyLogo || '/placeholder.svg?height=64&width=64&query=company+logo'}
                        alt={`${job.company} logo`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold mb-2">{job.title}</h1>
                      <div className="flex items-center text-muted-foreground mb-2">
                        <Building className="h-4 w-4 mr-2" />
                        {job.company}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Posted {formatDate(job.postedDate)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge className={getTypeColor(job.type)}>
                    {job.type.replace('-', ' ')}
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card className="animate-slide-up">
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle>Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <Star className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Info */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle>Job Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Salary
                  </div>
                  <div className="font-medium">
                    {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    Deadline
                  </div>
                  <div className={`font-medium ${isExpired ? 'text-red-500' : ''}`}>
                    {formatDate(job.deadline)}
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Job Type
                  </div>
                  <div className="font-medium capitalize">
                    {job.type.replace('-', ' ')}
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-muted-foreground">
                    <Users className="h-4 w-4 mr-2" />
                    Applicants
                  </div>
                  <div className="font-medium">
                    {mockApplications.filter(app => app.jobId === job.id).length} applied
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Apply Button */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-6">
                {!user ? (
                  <div className="text-center space-y-4">
                    <p className="text-muted-foreground">Sign in to apply for this job</p>
                    <Button asChild className="w-full">
                      <Link href="/login">Sign In</Link>
                    </Button>
                  </div>
                ) : hasApplied ? (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      You have already applied for this job. Check your application status in your dashboard.
                    </AlertDescription>
                  </Alert>
                ) : isExpired ? (
                  <Alert variant="destructive">
                    <AlertDescription>
                      This job posting has expired and is no longer accepting applications.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" size="lg">
                        Apply Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Apply for {job.title}</DialogTitle>
                        <DialogDescription>
                          Submit your application for this position at {job.company}.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                          <Textarea
                            id="coverLetter"
                            placeholder="Tell us why you're interested in this position..."
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            rows={4}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button 
                          onClick={handleApply} 
                          disabled={isApplying}
                          className="w-full"
                        >
                          {isApplying ? 'Submitting...' : 'Submit Application'}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <CardHeader>
                <CardTitle>About {job.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={job.companyLogo || '/placeholder.svg?height=48&width=48&query=company+logo'}
                      alt={`${job.company} logo`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">{job.company}</h3>
                    <p className="text-sm text-muted-foreground">Technology Company</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  A leading technology company focused on innovation and excellence. 
                  We provide cutting-edge solutions and foster a collaborative work environment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
