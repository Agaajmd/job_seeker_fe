import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-10 space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold">Tentang</h1>
          <p className="text-muted-foreground">
            aga job seeker adalah platform pencarian kerja untuk membantu talenta Indonesia menemukan karier impian.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-3 items-stretch">
          <Card>
            <CardHeader>
              <CardTitle>Misi</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Menghubungkan perusahaan dan pencari kerja secara cepat, transparan, dan menyenangkan.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Fitur</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2">
              <ul className="list-disc pl-5">
                <li>Lowongan kurasi dari berbagai industri</li>
                <li>Profil profesional untuk menonjolkan keahlian</li>
                <li>Pengelolaan lamaran yang sederhana</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Kontak</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground break-words">
              Butuh bantuan? Hubungi kami di support@example.com
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
