import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { report } = await req.json();

    if (!report || report.trim() === "") {
      return NextResponse.json(
        {
          error: "Report is required.",
        },
        {
          status: 400,
        }
      );
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are NetaAI, an AI assistant helping Members of Parliament understand citizen complaints.

Analyze the complaint below and return ONLY valid JSON.

Do NOT wrap the response in markdown.
Do NOT use \`\`\`json.
Do NOT explain anything.

Return exactly this schema:

{
  "category": "",
  "priority": "",
  "department": "",
  "location": "",
  "summary": ""
}

Rules:

Category must be one of:
- Roads
- Water
- Electricity
- Healthcare
- Education
- Sanitation
- Public Safety
- Other

Priority must be one of:
- Low
- Medium
- High

Department should contain the responsible government department.

Location should extract any mentioned area or landmark.
If unavailable, return "Not specified".

Summary should be under 40 words.

Citizen Complaint:

${report}
`;

    const result = await model.generateContent(prompt);

    const response = result.response;

    const text = response.text();

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let parsed;

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        {
          error: "AI returned an invalid response.",
          raw: cleaned,
        },
        {
          status: 500,
        }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Gemini Error:", error);

    return NextResponse.json(
      {
        error: "AI analysis failed.",
      },
      {
        status: 500,
      }
    );
  }
}