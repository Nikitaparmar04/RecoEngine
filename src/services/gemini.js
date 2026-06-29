// gemini.js
// Service layer to get product recommendations using Google Gemini API via Axios.

import axios from "axios";

// Read the API key from environment variables
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL_NAME = "gemini-2.5-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_API_KEY}`;

/**
 * Gets product recommendations based on user preference using Gemini API.
 * 
 * @param {string} preference - User input describing what they are looking for
 * @param {Array} products - Complete list of available products
 * @returns {Promise<Array<number>>} Array of recommended product IDs
 */
export const getRecommendations = async (preference, products) => {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("your_gemini_api_key_here")) {
    throw new Error("Gemini API Key is missing or set to the default placeholder. Please add your actual key to the .env file.");
  }

  if (!preference || !preference.trim()) {
    return [];
  }

  // Build the prompt containing context, instructions, and product details
  const prompt = `
You are a Product Recommendation Assistant for a tech gadget store.
Your task is to recommend products from the list below based on the user's preference.

User Preference:
"${preference}"

Available Product List (JSON format):
${JSON.stringify(products, null, 2)}

Instructions:
1. Analyze the user preference and match it with the product names, categories, descriptions, and prices.
2. Select the most relevant products (up to 5 products) and return their IDs in recommended_ids.
3. If the user is asking for something that does NOT exist at all in the available product list
   (e.g., gaming chairs, drones, refrigerators, clothes), set out_of_scope to true and recommended_ids to [].
4. If there are partial matches or related products, always include them and set out_of_scope to false.
5. Return ONLY a valid JSON object. No markdown, no explanations, no code blocks.
`;

  try {
    const response = await axios.post(
      API_URL,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              recommended_ids: {
                type: "ARRAY",
                items: {
                  type: "INTEGER",
                },
                description: "List of recommended product IDs",
              },
              out_of_scope: {
                type: "BOOLEAN",
                description: "True if the user's query is completely outside the product catalog",
              },
            },
            required: ["recommended_ids", "out_of_scope"],
          },
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Extract text response from Gemini API response structure
    const candidate = response.data?.candidates?.[0];
    const textResponse = candidate?.content?.parts?.[0]?.text;

    if (!textResponse) {
      console.warn("Gemini returned an empty response.");
      return [];
    }

    // Parse response
    const parsedData = JSON.parse(textResponse.trim());

    // Return both the IDs and the out_of_scope flag together
    if (parsedData && Array.isArray(parsedData.recommended_ids)) {
      return {
        ids: parsedData.recommended_ids,
        outOfScope: parsedData.out_of_scope === true,
      };
    }

    return { ids: [], outOfScope: false };
  } catch (error) {
    console.error("Gemini API error:", error.message || error);
    throw error;
  }
};

export default getRecommendations;

