import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ reply: "No message received" });
    }

    let reply = "I can help with food, health, digestion, and diet.";
    const text = message.toLowerCase();

    if (text.includes("stomach") && text.includes("pain")) {
      reply =
        "For stomach pain, eat light food like rice, curd, banana, and avoid spicy food.";
    } else if (text.includes("fever")) {
      reply =
        "During fever, drink fluids and eat light food. Consult a doctor if fever persists.";
    } else if (text.includes("healthy")) {
      reply =
        "A healthy diet includes vegetables, fruits, proteins, and less oil.";
    } else if (text.includes("pizza") || text.includes("burger")) {
      reply =
        "Fast food is okay occasionally but not recommended daily.";
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong in backend" },
      { status: 500 }
    );
  }
}