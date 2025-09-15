"use client"

import Link from 'next/link'
import { motion } from '@/components/motion'
import * as Lucide from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const FallbackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
  const BriefcaseIcon = ((Lucide as any)["Briefcase"] as React.ComponentType<React.SVGProps<SVGSVGElement>>) || FallbackIcon
  const MailIcon = ((Lucide as any)["Mail"] as React.ComponentType<React.SVGProps<SVGSVGElement>>) || FallbackIcon
  const PhoneIcon = ((Lucide as any)["Phone"] as React.ComponentType<React.SVGProps<SVGSVGElement>>) || FallbackIcon
  const MapPinIcon = ((Lucide as any)["MapPin"] as React.ComponentType<React.SVGProps<SVGSVGElement>>) || FallbackIcon

  const footerLinks = {
    jobSeeker: [
      { name: 'Cari Lowongan', href: '/jobs' },
      { name: 'Perusahaan', href: '/companies' },
      { name: 'Tips Karir', href: '/career-tips' },
      { name: 'Panduan Gaji', href: '/salary-guide' },
      { name: 'CV Builder', href: '/cv-builder' }
    ],
    employer: [
      { name: 'Pasang Lowongan', href: '/hr/jobs/create' },
      { name: 'Paket Harga', href: '/hr/pricing' },
      { name: 'Sumber Daya HR', href: '/hr/resources' },
      { name: 'Dukungan HR', href: '/hr/support' },
      { name: 'Analytics', href: '/hr/analytics' }
    ],
    company: [
      { name: 'Tentang Kami', href: '/about' },
      { name: 'Karir', href: '/careers' },
      { name: 'Blog', href: '/blog' },
      { name: 'Press Release', href: '/press' },
      { name: 'Investor', href: '/investor' }
    ],
    support: [
      { name: 'Pusat Bantuan', href: '/help' },
      { name: 'Kontak', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Kebijakan Privasi', href: '/privacy' },
      { name: 'Syarat & Ketentuan', href: '/terms' }
    ]
  }

  const socialLinks = [
    { name: 'Facebook', icon: 'Facebook', href: '#' },
    { name: 'Twitter', icon: 'Twitter', href: '#' },
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', href: '#' }
  ] as const

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                {BriefcaseIcon ? <BriefcaseIcon className="h-6 w-6 text-primary" /> : null}
              </motion.div>
              <span className="text-lg font-bold text-primary">aga job seeker</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Portal lowongan kerja terdepan di Indonesia. Temukan karir impianmu dan 
              kembangkan potensi terbaikmu bersama perusahaan terbaik.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = ((Lucide as any)[social.icon] as React.ComponentType<React.SVGProps<SVGSVGElement>>) || FallbackIcon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Job Seeker Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Pencari Kerja</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.jobSeeker.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Employer Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Perusahaan</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.employer.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Perusahaan</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Dukungan</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="pt-4 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                {MailIcon ? <MailIcon className="h-4 w-4" /> : null}
                <span>support@agajobseeker.id</span>
              </div>
              <div className="flex items-center space-x-2">
                {PhoneIcon ? <PhoneIcon className="h-4 w-4" /> : null}
                <span>+62 21 1234 5678</span>
              </div>
              <div className="flex items-center space-x-2">
                {MapPinIcon ? <MapPinIcon className="h-4 w-4" /> : null}
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} aga job seeker Indonesia. Semua hak dilindungi.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Syarat & Ketentuan
            </Link>
            <Link href="/cookies" className="hover:text-primary transition-colors">
              Kebijakan Cookie
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
