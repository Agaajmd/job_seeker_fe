'use client'

<<<<<<< HEAD
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
=======
import { useState } from 'react'
import { motion } from '@/components/motion'
>>>>>>> 749161f (add companies and about)
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Search, MapPin, Briefcase, Users, TrendingUp, Star, ArrowRight, Building, Clock } from 'lucide-react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { JobCard } from '@/components/job-card'
import { PageTransition } from '@/components/page-transition'
import { mockJobs, jobCategories } from '@/lib/mock-data'

function seededRandom(seed: number) {
  let x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('')

  const featuredJobs = mockJobs.slice(0, 6)
  
  const stats = [
    { icon: Briefcase, label: 'Lowongan Aktif', value: '10,000+', color: 'text-blue-600' },
    { icon: Building, label: 'Perusahaan', value: '5,000+', color: 'text-green-600' },
    { icon: Users, label: 'Pengguna Aktif', value: '50,000+', color: 'text-purple-600' },
    { icon: TrendingUp, label: 'Tingkat Sukses', value: '95%', color: 'text-orange-600' },
  ]

<<<<<<< HEAD
  const [categories, setCategories] = useState(() => (
    jobCategories.slice(0, 8).map((category, index) => ({
      name: category,
      count: 0,
      color: [
        'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
        'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300',
        'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
        'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300'
      ][index % 8]
    }))
  ));

  useEffect(() => {
    setCategories((prev) =>
      prev.map((cat) => ({
        ...cat,
        count: Math.floor(Math.random() * 2000) + 500
      }))
    );
  }, []);
=======
  const categories = jobCategories.slice(0, 8).map((category, index) => ({
    name: category,
    count: Math.floor(seededRandom(index + 1) * 2000) + 500,
    color: [
      'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300',
      'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300'
    ][index % 8]
  }))
>>>>>>> 749161f (add companies and about)

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (location) params.set('location', location)
    
    window.location.href = `/jobs?${params.toString()}`
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-5" />
          
          <div className="container mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                Temukan Karir Impianmu
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Jelajahi ribuan peluang kerja dari perusahaan terbaik di Indonesia. 
                Mulai perjalanan karirmu bersama kami hari ini.
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div 
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="p-6 shadow-xl border-0 bg-card/80 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input
                      placeholder="Posisi, kata kunci, atau perusahaan"
                      className="pl-10 h-12 border-0 bg-background/50"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                  <div className="flex-1 relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input
                      placeholder="Lokasi"
                      className="pl-10 h-12 border-0 bg-background/50"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                  <Button size="lg" className="h-12 px-8 group" onClick={handleSearch}>
                    Cari Lowongan
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center group"
                  variants={itemVariants}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-background rounded-full mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Job Categories */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Jelajahi Berdasarkan Kategori</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Temukan peluang kerja di berbagai industri dan temukan yang paling sesuai dengan keahlianmu.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {categories.map((category, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Link href={`/jobs?category=${category.name.toLowerCase()}`}>
                    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group border-0 bg-gradient-to-br from-background to-muted/30">
                      <CardContent className="p-6 text-center">
                        <Badge className={`${category.color} mb-3 group-hover:scale-105 transition-transform`}>
                          {category.name}
                        </Badge>
                        <div className="text-sm text-muted-foreground">
                          {category.count.toLocaleString()} lowongan
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Featured Jobs */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Lowongan Unggulan</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Peluang kerja pilihan dari perusahaan terbaik yang mencari profesional berbakat.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {featuredJobs.map((job, index) => (
                <motion.div key={job.id} variants={itemVariants}>
                  <JobCard job={job} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Button size="lg" asChild className="group">
                <Link href="/jobs">
                  Lihat Semua Lowongan
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-4">Apa Kata Mereka</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Dengar pengalaman dari para profesional yang telah menemukan karir impian mereka.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  name: "Ahmad Rizki",
                  role: "Software Engineer",
                  company: "TechCorp",
                  content: "aga job seeker membantu saya menemukan pekerjaan impian sebagai software engineer. Prosesnya mudah dan cepat!",
                  avatar: "/placeholder.svg?height=60&width=60"
                },
                {
                  name: "Sari Dewi",
                  role: "UI/UX Designer",
                  company: "Design Studio",
                  content: "Platform yang sangat user-friendly dengan banyak pilihan lowongan berkualitas. Highly recommended!",
                  avatar: "/placeholder.svg?height=60&width=60"
                },
                {
                  name: "Budi Santoso",
                  role: "Product Manager",
                  company: "StartupXYZ",
                  content: "Fitur pencarian yang canggih memudahkan saya menemukan posisi yang sesuai dengan skill dan pengalaman.",
                  avatar: "/placeholder.svg?height=60&width=60"
                }
              ].map((testimonial, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-6 h-full border-0 bg-gradient-to-br from-background to-muted/30">
                    <CardContent className="p-0">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 rounded-full bg-muted mr-4 overflow-hidden">
                          <img 
                            src={testimonial.avatar || "/placeholder.svg"} 
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                      <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                      <div className="flex mt-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=1200')] opacity-10" />
          <div className="container mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-4">Siap Memulai Perjalanan Karirmu?</h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Bergabunglah dengan ribuan profesional yang telah menemukan pekerjaan impian melalui platform kami.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild className="group">
                  <Link href="/register">
                    Buat Akun Gratis
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary group" 
                  asChild
                >
                  <Link href="/jobs">
                    Jelajahi Lowongan
                    <Search className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  )
}
