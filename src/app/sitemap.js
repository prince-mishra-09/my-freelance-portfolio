import { projects } from '@/data/projects';

export default function sitemap() {
  const baseUrl = 'https://xwaked.com';

  const staticRoutes = [
    '',
    '/work',
    '/services',
    '/pricing',
    '/process',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : (route === '/pricing' || route === '/services' || route === '/work' ? 0.9 : 0.7),
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}${project.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
