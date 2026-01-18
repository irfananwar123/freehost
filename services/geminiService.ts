
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDeploymentAdvice = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User wants to know how to host their website/backend for free. Context: "${userInput}". 
      Provide a concise, professional step-by-step guide focusing on Render, GitHub, and free databases (like Neon or Supabase). 
      Format the response using Markdown. Include a section on "Avoiding Cold Starts" and "GitHub Workflow".`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I couldn't process that request right now. Please check your internet or try again later.";
  }
};

export const getStackRecommendation = async (frontend: string, backend: string, database: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Recommend a free hosting stack for this setup: 
      Frontend: ${frontend}
      Backend: ${backend}
      Database: ${database}
      
      Suggest the specific providers (e.g., Render, Vercel, Supabase) and explain why they are a good match.`,
      config: {
        temperature: 0.5,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate recommendation at this time.";
  }
};
