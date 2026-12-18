import type { MetadataRoute } from 'next';

const baseUrl = 'https://projects.seanwalter.cn';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-19T00:00:00.000Z');

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/projects`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
  ];
}
