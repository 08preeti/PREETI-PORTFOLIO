import type { Metadata } from 'next';
import './globals.css';
import { PublicChrome } from '@/components/layout/PublicChrome';
import { JsonLd } from '@/components/shared/JsonLd';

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
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
      </head>
      <body className="bg-paper text-ink selection:bg-comic-yellow selection:text-ink min-h-screen flex flex-col font-sans overflow-x-hidden">
        {/* Accessible Skip Navigation Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-comic-yellow focus:text-ink focus:border-2 focus:border-ink focus:font-mono focus:font-bold focus:shadow-comic"
        >
          Skip to main content
        </a>
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
