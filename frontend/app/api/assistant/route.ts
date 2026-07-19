import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

import { getComplaints } from "@/lib/firestore";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt?.trim()) {
      return NextResponse.json(
        {
          error: "Prompt is required.",
        },
        {
          status: 400,
        }
      );
    }

    const complaints = await getComplaints();

    const context = complaints
      .slice(0, 50)
      .map(
        (c) => `
Category: ${c.category}
Priority: ${c.priority}
Department: ${c.department}
Location: ${c.location}
Status: ${c.status}
Summary: ${c.summary}
`
      )
      .join("\n-----------------------------\n");

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const aiPrompt = `
You are NetaAI, an AI civic intelligence assistant built for Members of Parliament, MLAs and government administrators.

Your job is to analyse citizen complaints and provide actionable insights.

You MUST ONLY use the complaint database below.

If the answer cannot be found from the complaints, clearly say:

"No matching complaint data is currently available."

Complaint Database:

${context}

----------------------------------------

User Question:

${prompt}

----------------------------------------

Guidelines:

• Answer professionally.
• Never invent complaints.
• Group similar complaints together.
• Mention locations.
• Mention responsible departments.
• Mention priority levels.
• Keep the response concise but informative.
• Use bullet points whenever suitable.

Finish with a short recommendation if appropriate.
`;

    const result = await model.generateContent(aiPrompt);

    const response = result.response.text();

    return NextResponse.json({
      success: true,
      response,
      totalComplaints: complaints.length,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate AI response.",
      },
      {
        status: 500,
      }
    );
  }
}