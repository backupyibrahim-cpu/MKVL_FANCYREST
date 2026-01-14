
import { GoogleGenAI, Type } from "@google/genai";
import { RecommendationRequest, RecommendationResponse } from "../types";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRecommendation = async (request: RecommendationRequest): Promise<RecommendationResponse> => {
  const model = 'gemini-3-flash-preview';
  
  const productContext = PRODUCTS.map(p => 
    `ID: ${p.id}, Name: ${p.name}, Flavor: ${p.flavor}, Macros: ${p.protein}g protein, ${p.calories} cal, Benefits: ${p.benefits.join(', ')}`
  ).join('\n');

  const prompt = `
    As a nutrition expert for FuelFlow Protein, recommend exactly ONE product from our list based on the user's goals and preferences.
    
    Products available:
    ${productContext}

    User Input:
    Goal: ${request.goal}
    Flavor Preference: ${request.flavorProfile}

    Instructions:
    - Return a valid JSON object.
    - Match the most appropriate bar to their goal (e.g., muscle gain needs high protein, weight loss needs lower calories).
    - Match the flavor profile.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedId: { type: Type.STRING, description: 'The ID of the recommended product' },
            reason: { type: Type.STRING, description: 'A short, persuasive reason why this is the perfect match' },
            tips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: '3 small lifestyle tips related to their goal'
            }
          },
          required: ['recommendedId', 'reason', 'tips']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result as RecommendationResponse;
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback recommendation
    return {
      recommendedId: '1',
      reason: "Our Midnight Cocoa Rush is our most popular all-rounder, perfect for any fitness journey!",
      tips: ["Stay hydrated", "Get 8 hours of sleep", "Consistency is key"]
    };
  }
};
