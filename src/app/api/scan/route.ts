import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { image, mediaType } = await req.json();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            data: image,
            mimeType: mediaType,
          },
        },
        `Identify the food in this photo and estimate its nutrition. Respond with ONLY raw JSON, no markdown, no code fences, in exactly this shape:
{"ingredients": "comma-separated visible foods", "name": string, "calories": number, "protein": number, "carbs": number, "fat": number, "fiber": number, "sugar": number, "confidence": "high" | "medium" | "low"}
All numeric values are grams, except calories which is kcal. These are rough estimates for a home nutrition app, not medical advice. If the image isn't food, set "name" to "Not food".`,
      ],
    });

    const raw = response.text ?? "{}";
    const clean = raw.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    if (typeof result?.name === "string" && result.name.trim().toLowerCase() === "not food") {
      return NextResponse.json({ error: "No meal found. Choose a photo that clearly shows food." }, { status: 422 });
    }
    const nutrients = ["calories", "protein", "carbs", "fat", "fiber", "sugar"];
    if (!result || typeof result.name !== "string" || !result.name.trim() ||
        typeof result.ingredients !== "string" ||
        !["high", "medium", "low"].includes(result.confidence) ||
        !nutrients.every(key => Number.isFinite(result[key]) && result[key] >= 0)) {
      return NextResponse.json({ error: "The scan was incomplete. Try another meal photo." }, { status: 502 });
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error("Scan failed", err instanceof Error ? err.name : "unknown error");
    return NextResponse.json({ error: "Scanning is temporarily unavailable. Try again later or add a meal manually." }, { status: 500 });
  }
}