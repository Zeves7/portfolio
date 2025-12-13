// src/app/projects/[id]/page.tsx
import { projects } from "../../../lib/projects";
import ProjectCard from "../../../components/ProjectCard";
import { notFound } from "next/navigation";

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);
  if (!project) notFound();

  return (
    <main>
      <ProjectCard
        title={project.title}
        description={project.description}
        image={project.image}
        repoUrl={project.repoUrl}
        liveUrl={project.liveUrl}
      />
    </main>
  );
}