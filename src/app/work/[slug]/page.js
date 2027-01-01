import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import InteractiveCaseStudy from '@/components/InteractiveCaseStudy';
import CityExpressCaseStudy from '@/components/CityExpressCaseStudy';
import CtaSection from '@/components/CtaSection';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug.split('/').pop(),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug.split('/').pop() === slug);
  if (!project) return { title: 'Case Study | Xwaked' };

  const statusSuffix = project.status === 'ongoing' ? ' (Ongoing Project)' : '';

  return {
    title: `${project.title}${statusSuffix} — Case Study | Xwaked`,
    description: project.description || `Case study for ${project.title}.`,
    openGraph: {
      title: `${project.title}${statusSuffix} — Case Study | Xwaked`,
      description: project.description,
      url: `https://xwaked.com${project.slug}`,
      images: project.coverImage ? [{ url: `https://xwaked.com${project.coverImage}` }] : [],
    }
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;

  const projectIndex = projects.findIndex(p => p.slug.split('/').pop() === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects[projectIndex + 1] || projects[0];

  return (
    <main>
      {project.layout === 'ecosystem' ? (
        <CityExpressCaseStudy project={project} nextProject={nextProject} />
      ) : (
        <InteractiveCaseStudy project={project} nextProject={nextProject} />
      )}
      <CtaSection />
    </main>
  );
}
