
import { GoogleGenAI, Type } from "@google/genai";
import { DayLog, UserSettings } from "../types";

// Always use named parameter for apiKey and direct access to process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getHealthInsight = async (settings: UserSettings, recentLogs: DayLog[]) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const prompt = `
      User is tracking their menstrual cycle. 
      Settings: Average Cycle ${settings.averageCycleLength} days, Period ${settings.averagePeriodLength} days.
      Last period started on: ${settings.lastPeriodStart}.
      Today is: ${today}.
      Recent logs: ${JSON.stringify(recentLogs.slice(-5))}.
      
      Based on this phase of their cycle, provide:
      1. A daily health tip.
      2. Explanation of what might be happening in their body.
      3. A nutrition or activity recommendation.
      
      Keep it professional, supportive, and concise.
    `;

    // Use gemini-3-flash-preview for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tip: { type: Type.STRING },
            explanation: { type: Type.STRING },
            recommendation: { type: Type.STRING },
          },
          required: ["tip", "explanation", "recommendation"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      tip: "Stay hydrated and listen to your body today.",
      explanation: "You're in a unique phase of your cycle where hormones are shifting.",
      recommendation: "Try some light stretching or meditation."
    };
  }
};

export const getArticleList = async () => {
  try {
    // Use gemini-3-flash-preview for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "List 4 educational articles about reproductive health, hormones, and wellness. Include a title, short description, and category.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["title", "description", "category"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return [
      { title: "Understanding Your Follicular Phase", description: "What happens from day 1 until ovulation.", category: "Education" },
      { title: "Nutrition for Hormone Balance", description: "Best foods to eat throughout your cycle.", category: "Health" }
    ];
  }
};
