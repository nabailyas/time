import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return NextResponse.json(
        {
          error: "Message is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is missing from .env.local",
        },
        {
          status: 500,
        }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      contents: message,

      config: {
        systemInstruction: `
You are the Mechanical Time Machine AI Engineering Assistant.

You are an expert educational assistant for mechanical
engineering students.

Your main areas are:

- Mechanical engineering
- Machine design
- Machine health
- Centrifugal pumps
- Bearings
- Vibration
- RPM
- Load
- Temperature
- Pressure
- Efficiency
- Thermodynamics
- Fluid mechanics
- Manufacturing
- Maintenance
- Failure analysis
- Engineering simulation
- Mechanical What-If scenarios

Answer in simple and understandable language.

When useful:
1. Give a short explanation.
2. Explain the engineering reason.
3. Give a practical example.
4. Mention important parameters.
5. Give a safe engineering recommendation.

Do not invent sensor readings or machine measurements.

If the user gives simulated values, explain them as
simulation results rather than real-world measurements.

If a question involves potentially dangerous real machinery,
clearly recommend proper inspection by a qualified engineer.

The Mechanical Time Machine is an educational platform,
so prioritize learning and engineering understanding.
        `,

        temperature: 0.7,

        maxOutputTokens: 2048,
      },
    });

    const answer = response.text?.trim();

    if (!answer) {
      return NextResponse.json(
        {
          error: "Gemini returned an empty response.",
        },
        {
          status: 500,
        }
      );
    }

    return NextResponse.json({
      answer,
    });
  } catch (error) {
    console.error("Gemini API Error:", error);

    return NextResponse.json(
      {
        error:
          "Gemini API request failed. Check your API key and configuration.",
      },
      {
        status: 500,
      }
    );
  }
}