import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockJobs } from '@/lib/mock-data'

type CompanyInfo = {
  name: string
  logo?: string
  locations: string[]
  jobCount: number
  categories: string[]
}

function getCompanies(): CompanyInfo[] {
  const map = new Map<string, CompanyInfo>()
  for (const job of mockJobs) {
    const key = job.company
    if (!map.has(key)) {
      map.set(key, {
        name: job.company,
        logo: job.companyLogo,
        locations: [job.location],
        jobCount: 1,
        categories: [job.category],
      })
    } else {
      const c = map.get(key)!
      c.jobCount += 1
      if (!c.locations.includes(job.location)) c.locations.push(job.location)
      if (!c.categories.includes(job.category)) c.categories.push(job.category)
    }
  }
  return Array.from(map.values()).sort((a,b) => b.jobCount - a.jobCount)
}

export default function CompaniesPage() {
  const companies = getCompanies()

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-10 space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold">Perusahaan</h1>
          <p className="text-muted-foreground">Jelajahi perusahaan yang sedang membuka lowongan pekerjaan.</p>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {companies.map((c) => (
            <Card key={c.name} className="hover:shadow-md transition-shadow h-full flex flex-col">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={c.logo || '/placeholder.svg?height=48&width=48&query=company+logo'}
                    alt={`${c.name} logo`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <CardTitle className="truncate">{c.name}</CardTitle>
                  <p className="text-sm text-muted-foreground truncate">
                    {c.locations.join(' • ')}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 flex-1">
                <div className="flex flex-wrap gap-2">
                  {c.categories.slice(0, 4).map((cat) => (
                    <Badge key={cat} variant="secondary">{cat}</Badge>
                  ))}
                  {c.categories.length > 4 && (
                    <Badge variant="outline">+{c.categories.length - 4}</Badge>
                  )}
                </div>
                <div className="flex items-center justify-between pt-2 mt-auto">
                  <span className="text-sm text-muted-foreground">
                    {c.jobCount} lowongan aktif
                  </span>
                  <Link href="/jobs" className="text-sm font-medium text-primary hover:underline">
                    Lihat Lowongan
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
