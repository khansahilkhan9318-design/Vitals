import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const extractBase64 = (dataUrl: string) => {
  const parts = dataUrl.split(',');
  return parts.length > 1 ? parts[1] : dataUrl;
};

const getMimeType = (dataUrl: string) => {
  const match = dataUrl.match(/^data:([^;]+);base64,/);
  return match ? match[1] : "image/jpeg";
};

export const analyzeMeal = async (imageData: string, userContext: any) => {
  const model = "gemini-2.0-flash";
  
  const prompt = `
    Analyze this meal image for a health-conscious user.
    User Profile: ${JSON.stringify(userContext.profile)}
    Recent Biomarkers: ${JSON.stringify(userContext.biomarkers)}

    Identify the food items, estimate quantities, and calculate nutritional data.
    Assess compatibility with the user's medical conditions and biomarkers.

    Return a JSON object with this structure:
    {
      "detectedItems": [
        { "id": "string", "name": "string", "confidence": number, "position": { "x": number, "y": number }, "quantity": "string", "calories": number }
      ],
      "nutritionalData": {
        "totalCalories": number,
        "macroNutrients": [
          { "name": "string", "value": number, "unit": "string", "dailyValue": number, "color": "string" }
        ],
        "vitamins": [
          { "name": "string", "value": number, "unit": "string", "dailyValue": number }
        ],
        "minerals": [
          { "name": "string", "value": number, "unit": "string", "dailyValue": number }
        ]
      },
      "compatibilityScores": [
        { "category": "string", "score": number, "status": "excellent|good|caution|avoid", "details": "string" }
      ],
      "foodCombinations": [
        { "items": ["string"], "type": "beneficial|problematic", "explanation": "string", "recommendation": "string" }
      ],
      "alternatives": [
        { "id": "string", "name": "string", "image": "string (placeholder url)", "alt": "string", "calories": number, "protein": number, "carbs": number, "fats": number, "matchScore": number, "benefits": ["string"], "prepTime": "string" }
      ],
      "overallScore": number
    }

    Notes:
    - Position x, y should be 0-100 relative to image.
    - Colors for macros: Protein (#00FF88), Carbs (#3B82F6), Fats (#A855F7), Fiber (#10B981).
    - Status: excellent (score > 90), good (70-90), caution (40-70), avoid (< 40).
    - Use picsum.photos for alternative images.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt },
        { 
          inlineData: { 
            mimeType: getMimeType(imageData), 
            data: extractBase64(imageData) 
          } 
        }
      ]
    },
    config: { responseMimeType: "application/json" }
  });

  return JSON.parse(response.text);
};

export const analyzeIngredients = async (input: { text?: string, image?: string }, userContext: any) => {
  const model = "gemini-2.0-flash";
  
  const prompt = `
    Analyze these ingredients or product image for biological compatibility.
    User Profile: ${JSON.stringify(userContext.profile)}
    Recent Biomarkers: ${JSON.stringify(userContext.biomarkers)}

    Return a JSON object with this structure:
    {
      "productName": "string",
      "productImage": "string (placeholder url)",
      "productImageAlt": "string",
      "brand": "string",
      "category": "string",
      "ingredients": ["string"],
      "nutritionalInfo": {
        "calories": number,
        "protein": number,
        "carbs": number,
        "fat": number,
        "fiber": number,
        "sugar": number
      },
      "allergens": [
        { "name": "string", "severity": "high|medium|low" }
      ],
      "healthScore": number,
      "compatibility": "safe|caution|avoid",
      "compatibilityReason": "string",
      "alternatives": [
        { "name": "string", "reason": "string" }
      ],
      "dietaryFlags": ["string"]
    }

    Notes:
    - Use picsum.photos for product images.
  `;

  let contents: any;
  if (input.image) {
    contents = {
      parts: [
        { text: prompt },
        { 
          inlineData: { 
            mimeType: getMimeType(input.image), 
            data: extractBase64(input.image) 
          } 
        }
      ]
    };
  } else {
    contents = prompt + "\n\nIngredients:\n" + input.text;
  }

  const response = await ai.models.generateContent({
    model,
    contents,
    config: { responseMimeType: "application/json" }
  });

  return JSON.parse(response.text);
};

export const analyzeMedicalReport = async (imageData: string) => {
  const model = "gemini-2.0-flash";
  
  const prompt = `
    Extract medical biomarkers from this laboratory report image.
    Return a JSON array of objects with this structure:
    [
      {
        "id": "string (unique)",
        "name": "string (e.g. HbA1c, LDL Cholesterol)",
        "value": "string",
        "unit": "string",
        "referenceRange": "string",
        "severity": "Normal|Borderline|High|Critical",
        "explanation": "string (brief clinical context)",
        "isAbnormal": boolean
      }
    ]
    Focus on clinical accuracy. If a value is outside the reference range, mark it as abnormal.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt },
        { 
          inlineData: { 
            mimeType: getMimeType(imageData), 
            data: extractBase64(imageData) 
          } 
        }
      ]
    },
    config: { responseMimeType: "application/json" }
  });

  return JSON.parse(response.text);
};
