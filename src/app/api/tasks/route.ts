import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const tasks = db
    .prepare("SELECT * FROM tasks ORDER BY created_at DESC")
    .all();
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const title = body.title?.trim();

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const result = db.prepare("INSERT INTO tasks (title) VALUES (?)").run(title);
  const task = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  return NextResponse.json(task, { status: 201 });
}
