// src/lib/projects.ts

export type Project = {
  id: string;
  title: string;
  image: string;
  description: string;
  link: string;
  repoUrl: string;
  liveUrl?: string};

export const projects: Project[] = [
  {
    id: "project1",
    title: "Landing Page de Restaurante",
    image: "/images/projects/project1.png",
    description:
      "Una landing page moderna para un restaurante italiano con menú interactivo.",
    link: "/projects/project1",
    repoUrl: "/projects/project1",
  },
  {
    id: "project2",
    title: "E-commerce de Ropa",
    image: "/images/projects/project2.png",
    description:
      "Tienda online con carrito de compras y pasarela de pagos integrada.",
      link: "/projects/project2",
    repoUrl: "/projects/project2",
  },
  {
    id: "project3",
    title: "Blog de Recetas",
    image: "/images/projects/project3.png",
    description:
      "Un blog con recetas italianas, buscador y sistema de comentarios.",
    link: "/projects/project3",
    repoUrl: "/projects/project3",
  },
];
