'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from '@/components/motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Briefcase, Loader2, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PageTransition } from '@/components/page-transition'
import { loginSchema } from '@/lib/validations'
import { joiResolver } from '@hookform/resolvers/joi'
import { useLogin } from '@/lib/hooks/userLogin'

export default function LoginPage() {
  const [userType, setUserType] = useState<'user' | 'hr'>('user')
  const [showPassword, setShowPassword] = useState(false)
  const { mutateAsync, isPending } = useLogin();
  const { login, isLoading } = useAuth()
  const router = useRouter()

<<<<<<< HEAD
  const form = useForm({
    resolver: joiResolver(loginSchema),
=======
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema) as any,
>>>>>>> 749161f (add companies and about)
    defaultValues: {
      username: '',
      email: '',
      password: '',
    }
  })
const onLogin = async (data: any) => {
  try {
     const res =await mutateAsync({
      email: data.email,
      username: data.username, 
      password: data.password
    });

<<<<<<< HEAD
    // Simpan token atau data user jika API mengembalikan
    if (res?.token) {
      localStorage.setItem('token', res.token);
=======
  const onSubmit = async (data: LoginFormData) => {
    const success = await login(data.email, data.password, userType)
    
    if (success) {
      router.push(userType === 'hr' ? '/hr/dashboard' : '/activity')
    } else {
      form.setError('root', {
        message: 'Email atau password tidak valid'
      })
>>>>>>> 749161f (add companies and about)
    }

    // Arahkan sesuai role
    router.push(res?.role === 'HRD' ? '/hr/dashboard' : '/dashboard');

  } catch (err: any) {
    form.setError('root', {
      message: err.message || 'Terjadi kesalahan saat login'
    });
  }
};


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
              <h1 className="text-2xl font-bold">Selamat Datang Kembali</h1>
              <p className="text-muted-foreground">Masuk ke akun Anda untuk melanjutkan</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle>Masuk</CardTitle>
                  <CardDescription>
                    Pilih jenis akun dan masukkan kredensial Anda
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <Tabs value={userType} onValueChange={(value) => setUserType(value as 'user' | 'hr')}>
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="user">Pencari Kerja</TabsTrigger>
                      <TabsTrigger value="hr">HR / Perusahaan</TabsTrigger>
                    </TabsList>

<<<<<<< HEAD
                    <form onSubmit={form.handleSubmit(onLogin)} className="space-y-4">
=======
                    <form onSubmit={(form.handleSubmit as any)(onSubmit)} className="space-y-4">
>>>>>>> 749161f (add companies and about)
                      {form.formState.errors.root && (
                        <Alert variant="destructive">
                          <AlertDescription>{form.formState.errors.root.message}</AlertDescription>
                        </Alert>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <Input
                          id="username"
                          type="text"
                          placeholder="Masukkan username Anda"
                          {...form.register('username')}
                          disabled={isLoading}
                        />
                        {form.formState.errors.username && (
                          <p className="text-sm text-destructive">{form.formState.errors.username.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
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
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Masukkan password Anda"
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

                      <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sedang masuk...
                          </>
                        ) : (
                          'Masuk'
                        )}
                      </Button>
                    </form>

                    <TabsContent value="user" className="mt-4">
                      <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                        <strong>Akun Demo:</strong><br />
                        Email: john@example.com<br />
                        Password: password123
                      </div>
                    </TabsContent>

                    <TabsContent value="hr" className="mt-4">
                      <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                        <strong>Akun Demo:</strong><br />
                        Email: hr@techcorp.com<br />
                        Password: password123
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>

                <CardFooter className="flex flex-col space-y-4">
                  <div className="text-sm text-center text-muted-foreground">
                    Belum punya akun?{' '}
                    <Link href="/register" className="text-primary hover:underline font-medium">
                      Daftar di sini
                    </Link>
                  </div>
                  
                  <div className="text-sm text-center">
                    <Link href="/forgot-password" className="text-primary hover:underline">
                      Lupa password?
                    </Link>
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
