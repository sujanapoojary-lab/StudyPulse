
import { GoogleGenAI } from "@google/genai";

const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function createFallbackPlan(subject, studyHours, level) {
  const hours = Math.max(1, Number(studyHours) || 1);
  const topics = [
    "Understand the basic concepts",
    "Study important topics",
    "Practice problems and examples",
    "Revise and test your knowledge",
  ];

  const session = hours / topics.length;

  return `
PERSONALIZED STUDY PLAN

Subject: ${subject}
Level: ${level || "Beginner"}
Available time: ${hours} hours

1. Learn the basics
   Time: ${session.toFixed(1)} hours
   ${topics[0]}

2. Important topics
   Time: ${session.toFixed(1)} hours
   ${topics[1]}

3. Practice
   Time: ${session.toFixed(1)} hours
   ${topics[2]}

4. Revision
   Time: ${session.toFixed(1)} hours
   ${topics[3]}

Take short breaks between sessions.
Review your difficult topics before finishing.

Note: This is a built-in fallback plan,
not an AI-generated response.
`;
}

export async function POST(request) {
  try {
    const { subject, studyHours, level } = await request.json();

    if (!subject || !studyHours || Number(studyHours) <= 0) {
      return Response.json(
        { message: "Enter a valid subject and study hours." },
        { status: 400 }
      );
    }

    const fallback = createFallbackPlan(
      subject,
      studyHours,
      level
    );

    // Use fallback if API key is unavailable
    if (!process.env.GEMINI_API_KEY) {
      return Response.json({
        recommendation: fallback,
        source: "fallback",
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
Create a personalized study plan.

Subject: ${subject}
Available study hours: ${studyHours}
Student level: ${level}

Include important topics, time allocation,
breaks and revision suggestions.
`;

    // Retry temporary server errors
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents: prompt,
        });

        return Response.json({
          recommendation: response.text,
          source: "gemini",
        });

      } catch (error) {
        const message = String(error.message || error);
        const temporary =
          message.includes("503") ||
          message.includes("UNAVAILABLE");

        if (!temporary) {
          console.error("Gemini error:", message);
          break;
        }

        if (attempt < 2) {
          await wait(1000 * Math.pow(2, attempt));
        }
      }
    }

    // Gemini unavailable: return fallback plan
    return Response.json({
      recommendation: fallback,
      source: "fallback",
    });

  } catch (error) {
    console.error("AI ERROR:", error);

    return Response.json(
      { message: "Unable to create your study plan." },
      { status: 500 }
    );
  }
}
