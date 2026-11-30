import React from 'react';

export const JsonLd: React.FC = () => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://preetichikkali.dev';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Preeti Chikkali',
        jobTitle: 'Full-Stack Developer & Creative Technologist',
        url: siteUrl,
        email: 'chikkalipreeti08@gmail.com',
        description:
          'Full-Stack Developer crafting high-performance digital experiences with comic storytelling aesthetics.',
        sameAs: [
          'https://github.com/preetichikkali',
          'https://linkedin.com/in/preetichikkali',
        ],
        knowsAbout: [
          'Next.js',
          'React',
          'TypeScript',
          'Node.js',
          'Express.js',
          'MongoDB',
          'Tailwind CSS',
          'GSAP',
          'Framer Motion',
          'Software Architecture',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'PANELVERSE | Preeti Chikkali Portfolio',
        description:
          'Creative developer portfolio combining comic storytelling, anime-inspired visuals, and high-performance engineering.',
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
