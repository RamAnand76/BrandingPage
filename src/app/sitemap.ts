import { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/caseStudies';
import { SOLUTIONS_APPROVED, solutions } from '@/lib/solutions';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://rhevez.com';

  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/our-works`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    // Draft solutions stay out of the sitemap until the team approves the copy.
    ...(SOLUTIONS_APPROVED
      ? [
          { url: `${baseUrl}/solutions`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
          ...solutions.map((x) => ({ url: `${baseUrl}/solutions/${x.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 })),
        ]
      : []),
    ...caseStudies.map((c) => ({
      url: `${baseUrl}/case-studies/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/our-works/rhevez-os`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ];

  // Temporarily excluded careers routes until fully ready for publishing
  /*
  const dynamicCareers = [
    'senior-ai-ml-engineer',
    'full-stack-product-engineer',
    'senior-brand-identity-designer'
  ].map(slug => ({
    url: `${baseUrl}/careers/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  */

  return staticRoutes;
}
