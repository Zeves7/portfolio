// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { projects } from "../lib/proyects";
import styles from "../styles/navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  // Detectamos si estamos en una página de proyecto
  const currentProject = projects.find(
    (project) => pathname === project.link
  );

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link href="/" className={styles.logo}>
          Zeves Waterlock Portfolio
        </Link>
        <Link href="/about" className={styles.link}>
          About me
        </Link>
      </div>

      <div className={styles.right}>
        {currentProject ? (
          <div className={styles.projectInfo}>
            <h3>{currentProject.title}</h3>
            <p>{currentProject.description}</p>
          </div>
        ) : (
          <Link href="/projects" className={styles.link}>
            Proyectos
          </Link>
        )}
      </div>
    </nav>
  );
}