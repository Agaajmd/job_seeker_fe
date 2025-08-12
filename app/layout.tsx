import type { Metadata } from 'next'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'
import { Toaster } from '@/components/ui/toaster'
import { ReactQueryProvider } from '@/components/ReactQueryProvider';

const queryClient = new QueryClient();

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JobPortal - Find Your Dream Job',
  description: 'Professional job portal for finding the best career opportunities in Indonesia',
  keywords: 'jobs, career, employment, Indonesia, job search, recruitment',
  authors: [{ name: 'JobPortal Team' }],
  openGraph: {
    title: 'JobPortal - Find Your Dream Job',
    description: 'Professional job portal for finding the best career opportunities',
    type: 'website',
    locale: 'id_ID',
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange={false}
          >
            <AuthProvider>
              {children}
              <Toaster />
            </AuthProvider>
          </ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  )
}
