import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded design of Gemini client to prevent crashing if the key is not set immediately on startup
let aiClient: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it via Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Email Parser Endpoint
app.post("/api/parse-email", async (req, res) => {
  const { emailText, childrenNames } = req.body;

  if (!emailText || typeof emailText !== "string" || emailText.trim() === "") {
    return res.status(400).json({ error: "No email text provided to parse" });
  }

  try {
    const ai = getAiClient();
    
    // Help the model resolve which kid is being referred to if children are provided
    const childrenPref = childrenNames && Array.isArray(childrenNames) && childrenNames.length > 0
      ? `The user's kids (children) names are: ${childrenNames.join(", ")}. Assign each extracted event to the matching child name if identified in the email context. Otherwise, use 'All' or leave blank.`
      : "Extract the child name if explicitly mentioned in the email (e.g., 'Dear Parent of Sarah...', or 're: Alex'). Otherwise, leave the childName property blank or set to null.";

    const prompt = `You are an expert school event organizer and calendar parsing assistant for New Zealand schools.
Analyze the following email, newsletter, flyer, or school notification text and extract ALL school events, deadlines, meetings, field trips, sport activities, holidays, exam dates, or school activities mentioned.

${childrenPref}

The school is based in New Zealand (NZ standard). Please use Kiwi terms and spelling (e.g., Year instead of Grade, Term 1-4 instead of seasonal semesters, "programme" or "organiser", "marathon / sports day", "gold coin donation", "sausage sizzle / Hāngī").
The current year is 2026. The current date is 2026-05-24 (Sunday). Translate relative dates like "next Thursday", "this Friday", "Monday morning", or "tomorrow" based on this current date. Keep in mind that the Kiwi school year starts in late January/early February and finishes in mid-December.

Input Email Notification Text:
"""
${emailText}
"""`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional assistant that parses school emails and documents to extract event details for parent calendars.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            events: {
              type: Type.ARRAY,
              description: "The list of school events extracted from the text.",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { 
                    type: Type.STRING, 
                    description: "Short, clear subject/title of the school event (e.g. 'Field Trip to Science Museum', 'Spring PTA Meeting', 'No School - Memorial Day')" 
                  },
                  date: { 
                    type: Type.STRING, 
                    description: "Date of the event in strict YYYY-MM-DD format. If multiple days, create separate event items or pick the first day and explain in description." 
                  },
                  time: { 
                    type: Type.STRING, 
                    description: "Specific time of the event (e.g., '08:30 AM', '18:00', or 'All Day' if no specific start hour is mentioned)" 
                  },
                  childName: { 
                    type: Type.STRING, 
                    description: "The name of the child that this event is for. Must be one of the known kids' names if match is identified, otherwise null or 'All'" 
                  },
                  description: { 
                    type: Type.STRING, 
                    description: "Detailed summary of what parents need to know, what to bring, cost, permission slips needed, contact email, dress code, homework instructions, etc." 
                  },
                  category: { 
                    type: Type.STRING, 
                    description: "Category of the event. Must be exactly one of: 'Parent-Teacher Meeting', 'Field Trip', 'Exam/Quiz', 'Sports/Arts', 'Holiday', 'Homework/Project', 'General'" 
                  },
                  location: { 
                    type: Type.STRING, 
                    description: "The place or venue (e.g. 'Classroom 4A', 'Auditorium', 'Main Gym', 'Online (Zoom)', or school address/name if off-campus)" 
                  }
                },
                required: ["title", "date", "category", "description"]
              }
            }
          },
          required: ["events"]
        }
      }
    });

    const parsedText = response.text;
    if (!parsedText) {
      return res.status(500).json({ error: "Gemini model returned empty response" });
    }

    try {
      const data = JSON.parse(parsedText);
      return res.json(data);
    } catch (parseErr) {
      console.error("Failed to parse Gemini model output as JSON:", parsedText);
      return res.status(500).json({ 
        error: "Failed to parse structured response from AI", 
        rawText: parsedText 
      });
    }
  } catch (error: any) {
    console.error("Error in /api/parse-email:", error);
    return res.status(500).json({ 
      error: error.message || "An expected error occurred while parsing using Gemini AI." 
    });
  }
});

// Configure Vite or Static Serve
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
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
