// Saves an email left in the contact note as a row in Jan's Google Sheet, through the script
// in scripts/google-sheet-signup.gs. Setup steps are in README.md.

const EMAIL = /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  // Only bots fill in the hidden field. Look successful and save nothing.
  if (body?.nickname) return Response.json({ ok: true });
  if (email.length > 254 || !EMAIL.test(email)) {
    return fail("That email doesn't look right. Please check it.", 400);
  }

  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (!url || !secret) return fail("Signups aren't open yet. Please check back soon.", 503);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, secret }),
      signal: AbortSignal.timeout(15_000),
    });
    // Apps Script answers 200 even when it fails, so check what it said.
    const result = await response.json();
    if (!response.ok || result?.ok !== true) throw new Error("The sheet refused the signup");
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Signup failed:", error instanceof Error ? error.message : error);
    return fail("That didn't save. Please try again in a minute.", 502);
  }
}
