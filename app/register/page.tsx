'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Briefcase, Loader2, Eye, EyeOff, User, Building } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { registerSchema, RegisterFormData } from '@/lib/validations'

export default function RegisterPage() {
  const [userType, setUserType] = useState<'user' | 'hr'>('user')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { register, isLoading } = useAuth()
  const router = useRouter()

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      location: '',
      role: 'user'
    }
  })

  const onSubmit = async (data: RegisterFormData) => {
    const success = await register({
      ...data,
      role: userType
    })
    
    if (success) {
      router.push(userType === 'hr' ? '/hr/dashboard' : '/dashboard')
    } else {
      form.setError('root', {
        message: 'Email sudah terdaftar atau terjadi kesalahan'
      })
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto">
            <motion.div 
              className="text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Briefcase className="h-8 w-8 text-primary" />
              </motion.div>
              <h1 className="text-2xl font-bold">Buat Akun Baru</h1>
              <p className="text-muted-foreground">Bergabunglah dengan ribuan profesional hari ini</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle>Daftar</CardTitle>
                  <CardDescription>
                    Buat akun untuk memulai perjalanan karir Anda
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <Tabs value={userType} onValueChange={(value) => setUserType(value as 'user' | 'hr')}>
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="user" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Pencari Kerja
                      </TabsTrigger>
                      <TabsTrigger value="hr" className="flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        HR / Perusahaan
                      </TabsTrigger>
                    </TabsList>

                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      {form.formState.errors.root && (
                        <Alert variant="destructive">
                          <AlertDescription>{form.formState.errors.root.message}</AlertDescription>
                        </Alert>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          placeholder="Masukkan nama lengkap Anda"
                          {...form.register('name')}
                          disabled={isLoading}
                        />
                        {form.formState.errors.name && (
                          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Masukkan email Anda"
                          {...form.register('email')}
                          disabled={isLoading}
                        />
                        {form.formState.errors.email && (
                          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Nomor Telepon</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Masukkan nomor telepon Anda"
                          {...form.register('phone')}
                          disabled={isLoading}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Lokasi</Label>
                        <Input
                          id="location"
                          placeholder="Masukkan lokasi Anda"
                          {...form.register('location')}
                          disabled={isLoading}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="password">Password *</Label>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Buat password"
                            {...form.register('password')}
                            disabled={isLoading}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                        {form.formState.errors.password && (
                          <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Konfirmasi Password *</Label>
                        <div className="relative">
                          <Input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Konfirmasi password Anda"
                            {...form.register('confirmPassword')}
                            disabled={isLoading}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                        {form.formState.errors.confirmPassword && (
                          <p className="text-sm text-destructive">{form.formState.errors.confirmPassword.message}</p>
                        )}
                      </div>

                      <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Membuat akun...
                          </>
                        ) : (
                          'Buat Akun'
                        )}
                      </Button>
                    </form>

                    <TabsContent value="user" className="mt-4">
                      <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                        <strong>Sebagai Pencari Kerja:</strong><br />
                        • Akses ke ribuan lowongan kerja<br />
                        • Buat profil dan portfolio<br />
                        • Lamar pekerjaan dengan mudah<br />
                        • Tracking status lamaran
                      </div>
                    </TabsContent>

                    <TabsContent value="hr" className="mt-4">
                      <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                        <strong>Sebagai HR / Perusahaan:</strong><br />
                        • Posting lowongan kerja<br />
                        • Kelola pelamar dan kandidat<br />
                        • Dashboard analytics<br />
                        • Sistem manajemen rekrutmen
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>

                <CardFooter className="flex flex-col space-y-4">
                  <div className="text-sm text-center text-muted-foreground">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="text-primary hover:underline font-medium">
                      Masuk di sini
                    </Link>
                  </div>
                  
                  <div className="text-xs text-center text-muted-foreground">
                    Dengan mendaftar, Anda menyetujui{' '}
                    <Link href="/terms" className="text-primary hover:underline">
                      Syarat & Ketentuan
                    </Link>{' '}
                    dan{' '}
                    <Link href="/privacy" className="text-primary hover:underline">
                      Kebijakan Privasi
                    </Link>{' '}
                    kami.
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>

        <Footer />
      </div>
    </PageTransition>
  )
}
