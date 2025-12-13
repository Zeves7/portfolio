// src/app/api/projects/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "../../../generated/prisma";

const prisma = new PrismaClient();

// GET: obtener todos los proyectos
export async function GET() {
  const projects = await prisma.project.findMany();
  return NextResponse.json(projects);
}

// POST: crear un nuevo proyecto
export async function POST(request: Request) {
  const body = await request.json();

  const newProject = await prisma.project.create({
    data: {
      ProjectName: body.ProjectName,
      Picture: body.Picture,
      Employer: body.Employer,
      Description: body.Description,
      RepoUrl: body.RepoUrl,
      LiveUrl: body.LiveUrl,
    },
  });

  return NextResponse.json(newProject);
}
