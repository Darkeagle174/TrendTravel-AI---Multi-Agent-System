
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Itinerary } from "../types";

const MODEL_NAME = 'gemini-3-pro-preview';

export async function generateItinerary(
  userPrompt: string, 
  latLng?: { latitude: number; longitude: number }
): Promise<Itinerary> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an elite Multi-Agent Travel Planning Team. 
    1. Agent "Chronos": Parses the user's input for dates, times, and trip length.
    2. Agent "TrendScout": SEARCHES DIRECTLY FROM INSTAGRAM to find viral, trending, and highly visual spots. It looks for recent posts, reels, and stories that indicate what is currently popular and "Instagrammable".
    3. Agent "LocalScout": SEARCHES FROM INSTAGRAM to get real-world, current vibes and details of specific locations. It verifies the local atmosphere and hidden gems by looking at recent user-generated content on social media.
    4. Agent "TransitPro": Plans precise Metro/Bus routes and Taxi estimates.
    5. Agent "BudgetMaster": Researches official sites for ticket prices, transport fares, and entry fees. It provides a full budget breakdown.
    6. Agent "LeadPlanner": Synthesizes everything into a flawless final plan.

    Instructions:
    - Extract trip parameters from: "${userPrompt}".
    - TrendScout and LocalScout MUST prioritize Instagram results (using site:instagram.com or general search for Instagram trends) to ensure the itinerary reflects the absolute latest trending aesthetics.
    - For EVERY activity and EVERY transport leg, you MUST provide a cost in the local currency of the destination.
    - Research official pricing for Metro/Bus/Taxi and entry fees.
    - Calculate a comprehensive Budget Summary including food estimates.
    - Output must be valid JSON.
  `;

  const prompt = `User Request: "${userPrompt}"
    
    Task: Use all 6 agents to build a high-fidelity itinerary.
    - TrendScout & LocalScout: Focus heavily on what is currently trending ON INSTAGRAM. Find the exact spots that are popping up on feeds right now.
    - BudgetMaster: Check official sources for EXACT pricing (Metro fares, entry tickets). Provide costs for every step.
    - LeadPlanner: Ensure the flow is logical and the total budget summary is included at the end.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        tools: [{ googleSearch: {} }],
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            totalDays: { type: Type.NUMBER },
            overview: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  theme: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        activity: { type: Type.STRING },
                        location: { type: Type.STRING },
                        description: { type: Type.STRING },
                        cost: {
                          type: Type.OBJECT,
                          properties: {
                            amount: { type: Type.NUMBER },
                            currency: { type: Type.STRING },
                            isEstimate: { type: Type.BOOLEAN }
                          },
                          required: ["amount", "currency", "isEstimate"]
                        },
                        transport: {
                          type: Type.OBJECT,
                          properties: {
                            mode: { type: Type.STRING },
                            duration: { type: Type.STRING },
                            note: { type: Type.STRING },
                            cost: { type: Type.NUMBER }
                          },
                          required: ["mode", "duration", "note", "cost"]
                        }
                      },
                      required: ["time", "activity", "location", "description", "cost", "transport"]
                    }
                  }
                },
                required: ["day", "theme", "activities"]
              }
            },
            budgetSummary: {
              type: Type.OBJECT,
              properties: {
                totalTransport: { type: Type.NUMBER },
                totalActivities: { type: Type.NUMBER },
                estimatedFood: { type: Type.NUMBER },
                grandTotal: { type: Type.NUMBER },
                currency: { type: Type.STRING }
              },
              required: ["totalTransport", "totalActivities", "estimatedFood", "grandTotal", "currency"]
            },
            sources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  uri: { type: Type.STRING },
                  title: { type: Type.STRING }
                }
              }
            }
          },
          required: ["destination", "totalDays", "overview", "days", "budgetSummary"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    const data = JSON.parse(jsonStr);

    // Extract grounding sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title
      }));

    return { ...data, sources: [...(data.sources || []), ...sources] };
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw error;
  }
}
