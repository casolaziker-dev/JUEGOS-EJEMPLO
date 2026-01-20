
import { GoogleGenAI } from "@google/genai";
import { GameResult } from "../types";

export const getGeminiCommentary = async (result: GameResult): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const prompt = `
      As a witty and enthusiastic arcade game commentator, provide a short (1-2 sentences) reaction to this game result:
      Game: ${result.gameName}
      Winner/Outcome: ${result.winner}
      ${result.score ? `Final Score: ${result.score}` : ''}
      ${result.isNewRecord ? "IMPORTANT: The player just set a NEW PERSONAL BEST record!" : ""}
      
      Keep it fun, slightly competitive, and encouraging. Respond in the language of the request (Spanish).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "¡Increíble partida! ¡Sigue así!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "¡Qué gran juego! ¡Felicidades al ganador!";
  }
};
