import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const email =
    typeof body === "object" && body !== null && "email" in body && typeof body.email === "string"
      ? body.email.trim()
      : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    return NextResponse.json(
      { message: "Email signup is not configured yet. Please check back soon." },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch(
      `https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
        cache: "no-store",
      },
    );
  } catch (error) {
    console.error("Newsletter provider request failed", error);
    return NextResponse.json(
      { message: "The signup service is temporarily unavailable. Please try again." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Newsletter provider rejected signup", {
      status: response.status,
      statusText: response.statusText,
    });
    return NextResponse.json(
      { message: "We couldn’t complete your signup. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "You’re on the list. We’ll be in touch." });
}
