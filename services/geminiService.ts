import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found via process.env.API_KEY");
  }
  return new GoogleGenAI({ apiKey });
};

export const polishAnswer = async (question: string, draft: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = "gemini-2.5-flash";
    
    const prompt = `
      You are an expert career coach for senior professionals (5+ years experience).
      
      Task: Rewrite the user's draft answer to a behavioral interview question.
      
      Requirements:
      1. Use the STAR method (Situation, Task, Action, Result).
      2. Tone: Confident, senior, quantifiable, and professional.
      3. Focus on leadership, technical depth, and business impact.
      4. Keep it under 150 words.

      Question: "${question}"
      User Draft: "${draft}"

      Return ONLY the polished answer text.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please check your API key.";
  }
};

export const generateRecruiterDM = async (role: string, company: string, skills: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = "gemini-2.5-flash";
    
    const prompt = `
      Write a warm but direct LinkedIn DM to a recruiter at ${company} regarding a ${role} position.
      
      Context:
      - Sender is a senior candidate (5+ years exp).
      - Key Skills to mention: ${skills}.
      
      Constraints:
      - Under 300 characters (critical).
      - Professional tone, no fluff.
      - Call to action: A brief chat.
      
      Return ONLY the message body.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate DM.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating DM.";
  }
};