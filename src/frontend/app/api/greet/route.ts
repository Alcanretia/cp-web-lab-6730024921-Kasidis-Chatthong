import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://127.0.0.1:3000";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name") ?? "";
  const query = name ? `?name=${encodeURIComponent(name)}` : "";

  try {
    const response = await fetch(`${BACKEND_URL}/greet${query}`);

    if (!response.ok) {
      return NextResponse.json(
        { message: "Backend request failed" },
        { status: response.status },
      );
    }

    const data = await response.json(); // { message: "Hello, ...!" }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Could not reach backend" },
      { status: 502 },
    );
  }
}
