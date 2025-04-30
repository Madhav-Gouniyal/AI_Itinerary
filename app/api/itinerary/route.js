import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req) {
  try {
    const { place, startDate, endDate, people } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'models/gemini-1.5-pro' });

    const prompt = `
Generate a simple travel itinerary and weather summary in JSON format ONLY — no explanations, no markdown, no code block.

JSON format:
{
  "weather": {
    "location": "City name",
    "temperature": 5,
    "condition": "Clear Sky",
    "maxTemp": 5,
    "minTemp": 5,
    "feelsLike": 3,
    "humidity": 45,
    "windSpeed": 2.79,
    "windDirection": 352,
    "seaLevel": 1014,
    "visibility": 10
  },
  "itinerary": [
    {
      "day": "Day 1: Arrivala",
      "activities": {
        "morning": [{ "title": "Activity", "description": "..." }],
        "afternoon": [...],
        "evening": [...]
      }
    }
  ]
}

Plan for ${people || 2} people visiting ${place} from ${startDate} to ${endDate}.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const rawText = await response.text();

    // Extract the first JSON-like block from the response
    const jsonMatch = rawText.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      throw new Error('No JSON object found in Gemini response.');
    }

    const cleanedText = jsonMatch[0];

    let parsed;
    try {
      parsed = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      throw new Error('Failed to parse Gemini response as JSON.');
    }

    return new Response(JSON.stringify({
      itinerary: parsed.itinerary || [],
      weather: parsed.weather || null
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate itinerary' }), {
      status: 500,
    });
  }
}
