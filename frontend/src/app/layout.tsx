import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { PublicChrome } from '@/components/layout/PublicChrome';
import { JsonLd } from '@/components/shared/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://preetichikkali.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'PANELVERSE | Preeti Chikkali — Full-Stack Developer & Creative Engineer',
    template: '%s | PANELVERSE',
  },
  description:
    'PANELVERSE is the creative developer portfolio of Preeti Chikkali. Combining comic storytelling, anime-inspired aesthetics, and full-stack software craftsmanship.',
  keywords: [
    'Preeti Chikkali',
    'PANELVERSE',
    'Full-Stack Developer',
    'Creative Developer',
    'Next.js 14',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'GSAP',
    'Framer Motion',
    'Software Architecture',
  ],
  authors: [{ name: 'Preeti Chikkali', url: siteUrl }],
  creator: 'Preeti Chikkali',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'PANELVERSE | Preeti Chikkali — Full-Stack Developer & Creative Engineer',
    description:
      'Explore featured software engineering projects, research publications, and interactive digital experiences.',
    siteName: 'PANELVERSE',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PANELVERSE — Preeti Chikkali Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PANELVERSE | Preeti Chikkali — Full-Stack Developer',
    description:
      'Explore featured software engineering projects, research publications, and interactive digital experiences.',
    images: ['/og-image.jpg'],
    creator: '@preetichikkali',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${plusJakartaSans.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="bg-surface-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 selection:bg-brand-500 selection:text-white min-h-screen flex flex-col font-sans overflow-x-hidden transition-colors">
        {/* Accessible Skip Navigation Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-brand-500 focus:text-white focus:rounded-xl focus:font-medium focus:shadow-soft-md"
        >
          Skip to main content
        </a>
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
