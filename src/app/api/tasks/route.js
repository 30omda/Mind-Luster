import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const PAGE_SIZE = 5;
const dbPath = path.join(process.cwd(), "db.json");

async function readDB() {
  const json = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(json);
}
async function writeDB(data) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function POST(request) {
  const body = await request.json();
  const db = await readDB();
  const newTask = {
    id: crypto.randomUUID(),
    title: body.title,
    description: body.description,
    column: body.column,
  };
  db.tasks.push(newTask);
  await writeDB(db);
  return NextResponse.json(newTask, { status: 201 });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const column = searchParams.get("column") ?? "";
  const search = (searchParams.get("search") ?? "")

    .trim()
    .toLowerCase();
  const page =
    Math.max(1, parseInt(searchParams.get("page") ?? "1", 10)) || 1;
  const limit =
    Math.min(
      50,
      Math.max(
        1,
        parseInt(searchParams.get("limit") ?? String(PAGE_SIZE), 10)
      )
    );

  const db = await readDB();
  let tasks = db.tasks;
  if (column) {

    tasks = tasks.filter(
      (task) => task.column === column
    );
  }

  if (search) {
    tasks = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search)
    );
  }
  const totalCount = tasks.length;
  const start = (page - 1) * limit;
  const data = tasks.slice(start, start + limit);
  const nextPage = start + limit < totalCount ? page + 1 : undefined;
  return NextResponse.json({
    data,
    totalCount,
    nextPage,
  });
}