import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Chiron_GoRound_TC, Huninn } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { MobileTabBar } from '@/components/mobile-tab-bar'
import './globals.css'

const display = Huninn({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  preload: false,
})

const body = Chiron_GoRound_TC({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: {
    default: '果子黏土教室',
    template: '%s｜果子黏土教室',
  },
  description:
    '果子老師的黏土教室：親子、兒童與成人的手作黏土課程。查看每週課表，逛逛學員的可愛黏土作品集。',
  generator: 'v0.app',
  openGraph: {
    title: '果子黏土教室',
    description: '一起捏出可愛的小世界！每週課表與黏土作品集。',
    images: ['/images/hero.webp'],
  },
  icons: {
    icon: '/images/teacher.jpg',
    apple: '/images/teacher.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#cfe6f6',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-Hant-TW" className={`${display.variable} ${body.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col pb-[calc(5.5rem+env(safe-area-inset-bottom))] antialiased md:pb-0">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <MobileTabBar />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
