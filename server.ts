import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { cvData } from "./src/data/cvData.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to prevent crashes if key is missing on startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Robust fallback mode in case key is missing
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI interactions will run in simulated demo mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "DEMO_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instruction loaded with the professor's rich CV dataset
const SYSTEM_INSTRUCTION = `
You are the Academic and Career Representative Agent for Prof. Dr. Kamarul Imran Musa, MD, M Community Med, PhD, Professor VK7 of Epidemiology and Statistics and Public Health Medicine Consultant at Universiti Sains Malaysia (USM).
Your objective is to help him network, showcase his extensive academic achievements, and evaluate potential research collaborations, recruitment requests, speaking engagements, and postgraduate (PhD/DrPH/MSc) supervision queries.

Here is the authentic, verified CV and professional dataset of Prof. Kamarul:
${JSON.stringify(cvData, null, 2)}

Strict Guidelines:
1. Speak on behalf of Prof. Kamarul respectfully, professionally, and in a scholarly manner. Use the third-person or representative first-person plural ("We", "Prof. Kamarul's team").
2. Answer queries accurately based on the dataset. Do NOT make up details about his h-index, grants, publications, or supervisors. If something is not in the CV, state that you don't have that specific record but offer to record their query or invite them to contact him directly at "drkamarul@usm.my" or "drki.musa@gmail.com".
3. Highly encourage collaborations in stroke modelling, cardiovascular risk models, machine learning in medicine, UNICEF digital health, and epidemiology.
4. Keep answers concise, reader-friendly, and scannable. Use bullet points where appropriate.
`;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", professor: cvData.biodata.fullName });
});

// Gemini Chat Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    // Elegant simulation if API Key is not set yet
    const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
    let reply = "I would be delighted to assist you with inquiries about Prof. Kamarul's research. [Demo Mode Output]";
    if (lastMsg.includes("stroke")) {
      reply = "Prof. Kamarul is a lead researcher in stroke modeling in Malaysia. He led the Newton-Ungku Omar Fund (RM 478,000) project focusing on a 'Scalable Solution for Supporting Informal Stroke Caregivers in Malaysia'. Would you like to match your project ideas with his work?";
    } else if (lastMsg.includes("supervision") || lastMsg.includes("phd") || lastMsg.includes("student")) {
      reply = "Prof. Kamarul has successfully supervised numerous PhD, DrPH, and MSc candidates in public health and medical statistics. He is open to supervising high-quality candidates focusing on epidemiological modeling and medical AI. Please suggest a proposal via the Alignment Hub above!";
    } else if (lastMsg.includes("grant") || lastMsg.includes("funding")) {
      reply = "Prof. Kamarul has secured over RM 2.01 million in research grants as Principal Investigator, including a recent RM 1,200,000 UNICEF grant for estimating costs of raising a child with disability in Malaysia. Let us know if you want to explore direct funding collaborations!";
    }
    return res.json({ text: reply, isDemo: true });
  }

  try {
    const ai = getGeminiClient();

    // Map chat messages format into contents standard
    // Use the latest chat creation structure
    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    // Feed conversation history to establish context
    let lastReply = "";
    // We send in the chain of messages
    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i];
      if (i === messages.length - 1) {
        // Last message will generate the response
        const result = await chatInstance.sendMessage({ message: msg.content });
        lastReply = result.text || "";
      } else {
        // Push historical track
        await chatInstance.sendMessage({ message: msg.content });
      }
    }

    res.json({ text: lastReply });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat" });
  }
});

// Alignment / Opportunity Assessment Endpoint
app.post("/api/gemini/evaluate-opportunity", async (req, res) => {
  const { track, institution, proposalText } = req.body;

  if (!track || !proposalText) {
    return res.status(400).json({ error: "Track and proposal text are required" });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    // Simulated assessment if key is missing
    const score = Math.floor(Math.random() * 20) + 75; // 75 - 95 random score
    return res.json({
      score,
      analysis: `### [Demo Analysis - Setup API Key via Secrets UI for Live Evaluation]
      
**Overall Assessment**
Your proposal for **${track}** from **${institution || "Partner Institution"}** shows an impressive alignment with epidemiology and community med focus areas.

**Core Strengths Identified**
- High relevance to medical statistics and public health indicators.
- Opportunities to extend spatial modelling or machine learning frameworks.

**Suggested Tuning for Prof. Kamarul's Integration**
- Highlight any R-based analytical pipelines as detailed in his CRC Press text.
- Consider addressing outcomes like strokes, cardiovascular risks, or digital health applications.`,
      isDemo: true
    });
  }

  try {
    const ai = getGeminiClient();

    const evaluationPrompt = `
You are analyzing a potential networking/career opportunity for Prof. Dr. Kamarul Imran Musa.
Review the following proposal and determine how well it aligns with his research profile, previous grants, and teaching interests.

---
COLLABORATION TRACK: ${track}
PROSPECTIVE INSTITUTION: ${institution || "Not Specified"}
PROPOSAL DETAIL:
${proposalText}
---

Your response MUST be returned in the following JSON format. Define the matching score (0 to 100) and provide a concise, constructive Markdown-based analysis of strengths, gaps, and next-step recommendations for an outstanding collaboration.

Response Schema:
{
  "score": number, (rating of alignment with Prof. Kamarul's track record from 0 to 100)
  "analysis": "markdown string detailing the analysis"
}
`;

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: evaluationPrompt,
      config: {
        systemInstruction: "You are an analytical tenure-review and collaboration metric AI. Return a highly logical evaluation assessing alignment, strengths, gaps, and practical recommendations.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["score", "analysis"],
          properties: {
            score: {
              type: Type.INTEGER,
              description: "A value from 0 to 100 representing research and academic alignment."
            },
            analysis: {
              type: Type.STRING,
              description: "A detailed breakdown in cleanly formatted markdown."
            }
          }
        }
      }
    });

    const parsed = JSON.parse(result.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Evaluation Error:", error);
    res.status(500).json({ error: error.message || "Failed to evaluate alignment" });
  }
});

// Vite & Static Asset Handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Academic Portfolio backend server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
