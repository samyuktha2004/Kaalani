
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function discoverTextile(base64Image: string) {
  const base64Data = base64Image.split(',')[1];
  
  const prompt = `Act as the Lead Kaalani Heritage Engineer. 
    Analyze this heirloom textile image strictly using the 'Kaalani Heritage Engineering & Manufacturing Manual'.
    
    1. Classify the Weave: Identify if it is "Banarasi Silk", "Kanchipuram Silk", "Ikat (Pochampally)", "Jamdani", or "Paithani Silk".
    2. Detect Motifs: Identify specific motifs (e.g., Mayil/Peacock, Lotus, Temple Border, Paisley, Bel Vine) present in the image and their cultural meanings as per Section 2.0.
    3. Condition Scan: Execute the 'Red Flag' Identification Criteria (Section 4.2). Specifically detect photo-oxidation (yellowing) or structural fragility.
    4. Heritage Story: Provide a luxury curator's 'Heritage Discovery' description based on the weave and motifs.
    5. Structural Assessment: Provide technical instructions for the Master Pattern Maker (Role 2).
    6. Pattern Layout: Provide JSON coordinates (0-100 scale) for a 2D pattern layout for a shoe (Vamp, Heel, Side Panel).
    
    Return a valid JSON response.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      {
        parts: [
          { text: prompt },
          { inlineData: { mimeType: 'image/jpeg', data: base64Data } }
        ]
      }
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          weave: { 
            type: Type.STRING, 
            description: "Must be exactly one of: Banarasi Silk, Kanchipuram Silk, Ikat (Pochampally), Jamdani, Paithani Silk." 
          },
          motifs: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                meaning: { type: Type.STRING }
              }
            } 
          },
          photoOxidized: { type: Type.BOOLEAN, description: "True if yellowing or significant age-degradation is visible." },
          heritageDescription: { type: Type.STRING },
          structuralAssessment: { type: Type.STRING },
          coordinates: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                points: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.NUMBER }
                  }
                },
                priority: { type: Type.STRING }
              }
            }
          }
        },
        required: ['weave', 'motifs', 'photoOxidized', 'heritageDescription', 'structuralAssessment', 'coordinates']
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateHeirloomMockup(base64Image: string) {
  const base64Data = base64Image.split(',')[1];
  
  const prompt = `Based on the provided fabric texture, generate a high-fidelity, studio-lit luxury sneaker mockup. 
    Design Requirements:
    - Shoe Type: Modern luxury designer sneaker.
    - Sole: Chunky, textured premium white platform sole.
    - Overlays: Crisp white leather panels on the toe cap, eyelet strips, and heel wrap.
    - Fabric Placement: Apply the EXACT texture and patterns from the uploaded image ONLY to the vamp (toe box area) and the large side panels of the sneaker.
    - Details: Neutral white laces, clean professional stitching.
    - Background: Minimalist neutral grey studio background with soft shadows.
    - Aesthetic: High-end fashion photography style. 
    Ensure the fabric motifs are clearly visible and integrated naturally into the shoe design.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Data } },
        { text: prompt }
      ]
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
