
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message = String(body.message || "").trim();
    const language = String(body.language || "English");

    if (!message || message.length > 3000) {
      return Response.json(
        { error: "Please enter a question of up to 3,000 characters." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://jansahay-ai.hatchable.site/api/assistant",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message, language }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch {
    return Response.json(
      { error: "JanSahay AI is temporarily unavailable. Please try again." },
      { status: 500 }
    );
  }
}
