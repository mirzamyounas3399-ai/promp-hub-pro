import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Ensure the API key is present
const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

try {
  if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI", error);
}

export const streamResponse = async (
  prompt: string,
  imageBase64: string | null,
  onChunk: (text: string, image?: string) => void
): Promise<string> => {
  if (!ai) {
    throw new Error("API Key is missing or invalid.");
  }

  let fullText = '';
  
  try {
    // Switch to image model if image is present, otherwise use standard flash
    const model = imageBase64 ? 'gemini-2.5-flash-image' : 'gemini-2.5-flash';
    
    let contents: any;

    if (imageBase64) {
      // Extract base64 data (remove data:image/png;base64, prefix if present)
      const base64Data = imageBase64.split(',')[1] || imageBase64;
      const mimeType = imageBase64.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1] || 'image/png';

      contents = {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: prompt }
        ]
      };
    } else {
      contents = prompt;
    }

    const responseStream = await ai.models.generateContentStream({
      model: model,
      contents: contents,
    });

    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      
      // Check for Text
      if (c.text) {
        fullText += c.text;
        onChunk(fullText, undefined);
      }

      // Check for Images (in case of image editing/generation)
      // Note: The structure requires checking candidates[0].content.parts
      if (c.candidates?.[0]?.content?.parts) {
        for (const part of c.candidates[0].content.parts) {
          if (part.inlineData) {
            const imgData = part.inlineData.data;
            const imgMime = part.inlineData.mimeType || 'image/png';
            const imgUrl = `data:${imgMime};base64,${imgData}`;
            // Pass the image URL back via callback
            onChunk(fullText, imgUrl);
          }
        }
      }
    }
    
    return fullText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};