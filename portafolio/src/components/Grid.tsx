// src/components/Grid.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "../lib/proyects"; // Importamos la lista de proyectos
import styles from "../styles/grid.module.css"; // Estilos CSS Modules

export default function Grid() {
  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <Link key={project.id} href={project.link} className={styles.card}>
          <div className={styles.imageWrapper}>
            <Image
              src={project.image}
              alt={project.title}
              width={300}
              height={200}
              className={styles.image}
            />
          </div>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
        </Link>
      ))}
    </div>
  );
}
