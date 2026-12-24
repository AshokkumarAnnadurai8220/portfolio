import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProjectBySlug, PROJECTS } from "@/content/projects/data";
import { CaseStudyDetail } from "@/components/case-study/CaseStudyDetail";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Case Study`,
    description: project.tagline,
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <CaseStudyDetail project={project} />
    </main>
  );
}
