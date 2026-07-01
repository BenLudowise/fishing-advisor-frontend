import { NextRequest, NextResponse } from "next/server";

// The Spring Boot backend URL. Set BACKEND_URL in .env.local for production;
// defaults to localhost:8080 for local dev.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8080";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Forward the browser's session cookie so the backend's free-query counter
  // tracks the same session across requests (shared with /api/advice).
  const incomingCookie = request.headers.get("cookie") ?? "";

  let backendResponse: Response;
  try {
    backendResponse = await fetch(`${BACKEND_URL}/api/gear-advice`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        cookie: incomingCookie,
      },
      body: JSON.stringify(body),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Couldn't reach the advisor service. Make sure the backend is running on " +
          BACKEND_URL,
      },
      { status: 502 }
    );
  }

  const data = await backendResponse.json().catch(() => null);

  const res = NextResponse.json(data, { status: backendResponse.status });

  // Pass the backend's session cookie back to the browser so the session
  // persists for the next request.
  const setCookie = backendResponse.headers.get("set-cookie");
  if (setCookie) {
    res.headers.set("set-cookie", setCookie);
  }

  return res;
}
