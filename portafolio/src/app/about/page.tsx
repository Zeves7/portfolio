// src/app/about/page.tsx
"use client";

import React from "react";

export default function AboutPage() {
  return (
    <main style={{ maxWidth: "800px", margin: "2rem auto", padding: "1rem" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Sobre mí</h1>
      <p style={{ fontSize: "1rem", lineHeight: "1.6", marginBottom: "2rem" }}>
        Soy Zeves, desarrollador web apasionado por la arquitectura escalable y
        la modularidad en proyectos frontend. Me especializo en React, Next.js,
        CSS Modules y diseño de componentes reutilizables. Mi objetivo es crear
        experiencias digitales claras, eficientes y atractivas.
      </p>

      <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
        Información de contacto
      </h2>
      <ul style={{ listStyle: "none", padding: 0, fontSize: "1rem" }}>
        <li>
          📧 Email:{" "}
          <a href="zeveswaterlock@gmail.com">zeveswaterlock@gmail.com</a>
        </li>
        <li>
          💼 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/tuusuario"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/tuusuario
          </a>
        </li>
        <li>
          🐙 GitHub:{" "}
          <a
            href="https://github.com/Zeves7"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/Zeves7
          </a>
        </li>
        <li>
          🌐 Portafolio:{" "}
          <a
            href="https://tusitio.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            tusitio.com
          </a>
        </li>
      </ul>
    </main>
  );
}