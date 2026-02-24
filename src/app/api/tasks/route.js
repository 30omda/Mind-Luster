import { NextResponse } from "next/server";

const JSON_SERVER = "http://localhost:4000";
const PAGE_SIZE = 5;

export async function POST(request) {
  const body = await request.json();
  const res = await fetch(`${JSON_SERVER}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const column = searchParams.get("column") ?? "";
  const search = (searchParams.get("search") ?? "").trim().toLowerCase();
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") ?? String(PAGE_SIZE), 10) || PAGE_SIZE));

  try {
    const url = new URL("/tasks", JSON_SERVER);
    if (column) url.searchParams.set("column", column);

    const res = await fetch(url.toString());
    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch tasks" }, { status: res.status });
    }

    const raw = await res.json();
    const all = Array.isArray(raw) ? raw : raw?.data ?? [];

    let filtered = all;
    if (search) {
      filtered = all.filter(
        (t) =>
          (t?.title ?? "").toLowerCase().includes(search) ||
          (t?.description ?? "").toLowerCase().includes(search)
      );
    }

    const totalCount = filtered.length;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);
    const nextPage = start + limit < totalCount ? page + 1 : undefined;

    return NextResponse.json({
      data,
      totalCount,
      nextPage,
    });
  } catch (err) {
    return NextResponse.json({ error: err?.message ?? "Server error" }, { status: 500 });
  }
}
