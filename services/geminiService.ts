
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ColorPaletteItem, FontPairing, ExpandedColorGroup } from "../types";

// Helper to create a new GoogleGenAI instance with the API key
const createGeminiClient = (): GoogleGenAI => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is not set. Please ensure it's configured.");
    // In a real application, you might throw an error or handle this more gracefully.
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateLogo = async (
  mission: string,
): Promise<string[]> => {
  try {
    const ai = createGeminiClient();
    const logoUrls: string[] = [];

    const aspectRatios = [
      { type: 'square', ratio: '1:1', promptSuffix: 'a compact, square lockup.' },
      { type: 'horizontal', ratio: '4:3', promptSuffix: 'a wide, horizontal lockup suitable for banners.' },
      { type: 'vertical', ratio: '3:4', promptSuffix: 'a tall, vertical lockup for specific layouts.' },
    ];

    for (const { type, ratio, promptSuffix } of aspectRatios) {
      const prompt = `A highly stylized and modern logo design for a company whose mission is: "${mission}". Generate ${promptSuffix} Focus on abstract representation, clean lines, and a professional aesthetic. Ensure consistent branding across these variations.`;

      const response = await ai.models.generateImages({
        model: "imagen-4.0-generate-001",
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: "image/png",
          aspectRatio: ratio,
        },
      });

      const base64ImageBytes: string | undefined =
        response.generatedImages?.[0]?.image?.imageBytes;
      if (base64ImageBytes) {
        logoUrls.push(`data:image/png;base64,${base64ImageBytes}`);
      } else {
        console.warn(`Could not generate ${type} logo for mission: "${mission}"`);
      }
    }

    if (logoUrls.length === 0) {
      throw new Error("No logos could be generated.");
    }

    return logoUrls;
  } catch (error) {
    console.error("Error generating logo variations:", error);
    throw new Error("Failed to generate logo image variations.");
  }
};

export const generateSecondaryMark = async (
  mission: string,
): Promise<string | null> => {
  try {
    const ai = createGeminiClient();
    const prompt = `A minimalist and versatile secondary brand mark or icon, derived from the core identity of a company whose mission is: "${mission}". This mark should be suitable for small applications like favicons or social media avatars. Focus on simplicity and scalability. Ensure a 1:1 aspect ratio.`;

    const response = await ai.models.generateImages({
      model: "imagen-4.0-generate-001",
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: "image/jpeg",
        aspectRatio: "1:1",
      },
    });

    const base64ImageBytes: string | undefined =
      response.generatedImages?.[0]?.image?.imageBytes;
    if (base64ImageBytes) {
      return `data:image/png;base64,${base64ImageBytes}`;
    }
    return null;
  } catch (error) {
    console.error("Error generating secondary mark:", error);
    throw new Error("Failed to generate secondary mark image.");
  }
};

export interface BrandElementsResponse {
  colorPalette: ColorPaletteItem[];
  fontPairings: FontPairing[];
}

export const generateBrandElements = async (
  mission: string,
): Promise<BrandElementsResponse> => {
  try {
    const ai = createGeminiClient();
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are an expert brand identity designer. Your task is to generate cohesive brand elements (color palette and font pairings) in JSON format based on a company's mission statement. Ensure that the generated colors are distinct and the font pairings are harmonious and legible.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colorPalette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: {
                    type: Type.STRING,
                    description: "The hex code of the color (e.g., #FFFFFF).",
                  },
                  name: {
                    type: Type.STRING,
                    description:
                      "A descriptive name for the color (e.g., Primary Blue).",
                  },
                  usage: {
                    type: Type.STRING,
                    description:
                      "Notes on where and how this color should be used in the brand.",
                  },
                },
                required: ["hex", "name", "usage"],
              },
              description: "A 5-color hex palette.",
              minItems: 5,
              maxItems: 5,
            },
            fontPairings: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    enum: ["header", "body"],
                    description: "The type of font (header or body).",
                  },
                  family: {
                    type: Type.STRING,
                    description: "The font family name (e.g., Roboto).",
                  },
                  usage: {
                    type: Type.STRING,
                    description: "Notes on the usage of this font.",
                  },
                  googleFontsLink: {
                    type: Type.STRING,
                    description:
                      "A direct link to the font's page on Google Fonts.",
                  },
                },
                required: ["type", "family", "usage", "googleFontsLink"],
              },
              description:
                "Two Google Font pairings: one for headers and one for body text.",
              minItems: 2,
              maxItems: 2,
            },
          },
          required: ["colorPalette", "fontPairings"],
        },
      },
    });

    const contentPrompt = `Generate a brand identity kit for a company with the following mission: "${mission}". Provide a 5-color hex palette and two Google Font pairings (one for headers, one for body), including usage notes and Google Fonts links.`;

    const response: GenerateContentResponse = await chat.sendMessage({
      message: contentPrompt,
    });

    let jsonStr = response.text.trim();
    // Some models might include markdown code block syntax, remove it if present.
    if (jsonStr.startsWith("```json") && jsonStr.endsWith("```")) {
      jsonStr = jsonStr.substring(7, jsonStr.length - 3).trim();
    }
    const result: BrandElementsResponse = JSON.parse(jsonStr);
    return result;
  } catch (error) {
    console.error("Error generating brand elements:", error);
    throw new Error("Failed to generate brand elements.");
  }
};

export const generateExpandedColorPalette = async (
  baseColors: ColorPaletteItem[],
): Promise<ExpandedColorGroup[]> => {
  try {
    const ai = createGeminiClient();
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `You are an expert color theorist and brand designer. Your task is to generate an expanded color palette in JSON format. For each provided base color, you need to generate 2-3 darker shades and 2-3 lighter tints, along with descriptive names and specific usage notes for each new color. The output must strictly follow the provided JSON schema.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              baseColor: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  usage: { type: Type.STRING },
                },
                required: ["hex", "name", "usage"],
              },
              shades: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING },
                    name: { type: Type.STRING },
                    usage: { type: Type.STRING },
                  },
                  required: ["hex", "name", "usage"],
                },
                minItems: 2,
                maxItems: 3,
              },
              tints: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING },
                    name: { type: Type.STRING },
                    usage: { type: Type.STRING },
                  },
                  required: ["hex", "name", "usage"],
                },
                minItems: 2,
                maxItems: 3,
              },
            },
            required: ["baseColor", "shades", "tints"],
          },
        },
      },
    });

    const formattedBaseColors = baseColors.map(color => `(${color.name} ${color.hex})`).join(', ');
    const contentPrompt = `For each of the following base colors, generate 2-3 distinct darker shades and 2-3 distinct lighter tints. For each generated shade and tint, provide its hex code, a descriptive name (e.g., "Dark Blue Shade", "Light Red Tint"), and specific usage notes (e.g., "Used for text on light backgrounds", "Accent for interactive elements"). Ensure the generated shades and tints are harmonious with the base color. Base colors: ${formattedBaseColors}.`;

    const response: GenerateContentResponse = await chat.sendMessage({
      message: contentPrompt,
    });

    let jsonStr = response.text.trim();
    if (jsonStr.startsWith("```json") && jsonStr.endsWith("```")) {
      jsonStr = jsonStr.substring(7, jsonStr.length - 3).trim();
    }
    const result: ExpandedColorGroup[] = JSON.parse(jsonStr);
    return result;
  } catch (error) {
    console.error("Error generating expanded color palette:", error);
    throw new Error("Failed to generate expanded color palette.");
  }
};
