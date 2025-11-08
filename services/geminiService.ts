
import { GoogleGenAI } from "@google/genai";
import { Item, Collection } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real app, the key would be set in the environment.
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getValuation = async (item: Item, collection: Collection): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please check your environment variables.";
  }

  const attributesString = Object.entries(item.attributes)
    .map(([key, value]) => {
      const attributeDef = collection.attributeSchema.find(attr => attr.id === key);
      return `${attributeDef?.name || key}: ${value}`;
    })
    .join(', ');

  const prompt = `
    You are an expert appraiser for collectible items. Provide a market valuation for the following item.
    Consider all its attributes to determine a realistic price range.
    Your response should be concise, providing the estimated value range and a very brief justification (1-2 sentences).

    Collection Type: ${collection.type}
    Collection Name: ${collection.name}

    Item Details:
    - Name: ${item.name}
    - Description: ${item.description}
    - Quantity: ${item.count}
    - Attributes: ${attributesString}

    Provide your valuation below.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error fetching valuation from Gemini API:", error);
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return "An unknown error occurred while fetching the valuation.";
  }
};
