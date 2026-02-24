import { NextResponse } from "next/server";

const JSON_SERVER = "http://localhost:4000";

async function proxy(request, id) {
  const url = `${JSON_SERVER}/tasks/${id}`;
  const init = {
    method: request.method,
    headers: Object.fromEntries(request.headers.entries()),
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }
  const res = await fetch(url, init);
  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function GET(request, context) {
  const { id } = await context.params;
  return proxy(request, id);
}

export async function PATCH(request, context) {
  const { id } = await context.params;
  return proxy(request, id);
}

export async function DELETE(request, context) {
  const { id } = await context.params;
  return proxy(request, id);
}
