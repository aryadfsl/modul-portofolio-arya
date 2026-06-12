import { NextResponse } from "next/server";
import { projects } from "../../../data";

export async function GET(_request, { params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json(project);
}
