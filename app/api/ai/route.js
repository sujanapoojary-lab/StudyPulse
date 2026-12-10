
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    const { subject, studyHours, level } = await request.json();

    if (!subject || !studyHours) {
      return Response.json(
        { message: "Subject and study hours are required" },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { message: "Gemini API key is missing. Check .env.local" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
      Create a personalized study plan for a student.

      Subject: ${subject}
      Available study hours: ${studyHours}
      Student level: ${level}

      Include important topics, time allocation,
      breaks and revision suggestions.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return Response.json({
      recommendation: response.text,
    });

  } catch (error) {
    console.error("AI ERROR:", error);

    return Response.json(
      { message: error.message || "Gemini AI request failed" },
      { status: 500 }
    );
  }
}
