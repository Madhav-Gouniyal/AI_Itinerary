import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req) {
  try {
    const { place, startDate, endDate, people, suggestedPlaces } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'models/gemini-1.5-pro' });

    const prompt = `
You are a travel planning assistant. Create a detailed trip plan for a group of ${people} people visiting ${place} from ${startDate} to ${endDate}.

The user has also suggested visiting: ${suggestedPlaces || 'No specific places'}.
Include these suggestions naturally across the itinerary days.

Return ONLY a valid JSON object in this structure (no explanations or markdown):

{
  "itinerary": [
    {
      "day": "Day 1: Arrival in ${place}",
      "activities": {
        "morning": [{ "title": "Activity", "description": "Short description" }],
        "afternoon": [],
        "evening": []
      }
    }
  ],
  "weather": {
    "city": "${place}",
    "temp": 5,
    "description": "Clear Sky",
    "windSpeed": 2.79,
    "windDirection": 352,
    "humidity": 45,
    "maxTemp": 5,
    "minTemp": 5,
    "feelsLike": 3,
    "seaLevel": 1014,
    "visibility": 10
  },
  "cuisine": [
    "Butter Chicken (Punjab)",
    "Masala Dosa (South India)",
    "Rogan Josh (Kashmir)",
    "Pav Bhaji (Mumbai)",
    "Fish Curry (Goa)"
  ]
}

IMPORTANT: Only return the JSON object. Do NOT include triple backticks, markdown, or any explanation.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = await response.text();

    console.log("🔍 Gemini raw response:", rawText);

    // Extract valid JSON using regex
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('❌ No valid JSON found in Gemini response.');

    const parsed = JSON.parse(jsonMatch[0]);

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('❌ Error calling Gemini API:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate itinerary' }), {
      status: 500,
    });
  }
}
