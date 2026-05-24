/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { Mood, TypingMetrics, PredictionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function analyzeMood(metrics: TypingMetrics): Promise<PredictionResult> {
  const prompt = `Analyze: WPM:${metrics.wpm}, KPM:${metrics.kpm}, Delays:${metrics.avgDelay}ms, Backspaces:${metrics.backspaces}, Emojis:${metrics.emojiCount}, Text:"${metrics.text}". Respond ONLY with JSON { mood:Mood, confidence:number, motivation:string, analysis:string } following rules: High WPM+Emojis=Excited; Steady WPM+Positive=Happy; Low WPM+Delays=Sad; High backspaces+delays=Stressed; Else=Neutral.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mood: {
              type: Type.STRING,
              enum: Object.values(Mood),
              description: "The predicted mood.",
            },
            confidence: {
              type: Type.NUMBER,
              description: "Confidence percentage of the prediction (0-100).",
            },
            motivation: {
              type: Type.STRING,
              description: "A short, creative motivational message for this mood.",
            },
            analysis: {
              type: Type.STRING,
              description: "A brief technical explanation of why this mood was chosen based on metrics.",
            },
          },
          required: ["mood", "confidence", "motivation", "analysis"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return result as PredictionResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback logic if API fails
    return {
      mood: Mood.NEUTRAL,
      confidence: 50,
      motivation: "Keep going, you're doing great!",
      analysis: "Unable to reach AI analyzer. Using fallback heuristic."
    };
  }
}
