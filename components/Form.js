'use client';
import { useState } from 'react';

export default function Form() {
  const [place, setPlace] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [people, setPeople] = useState(2);
  const [suggestedPlaces, setSuggestedPlaces] = useState('');
  const [itinerary, setItinerary] = useState([]);
  const [weather, setWeather] = useState(null);
  const [cuisine, setCuisine] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setItinerary([]);
    setWeather(null);
    setCuisine([]);

    const response = await fetch('/api/itinerary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ place, startDate, endDate, people, suggestedPlaces }),
    });

    const data = await response.json();
    setItinerary(data.itinerary || []);
    setWeather(data.weather || null);
    setCuisine(data.cuisine || []);
    setLoading(false);
  };

  const updateActivity = (dayIndex, time, activityIndex, newTitle, newDescription) => {
    const updated = [...itinerary];
    updated[dayIndex].activities[time][activityIndex] = {
      title: newTitle,
      description: newDescription,
    };
    setItinerary(updated);
  };

  const deleteActivity = (dayIndex, time, activityIndex) => {
    const updated = [...itinerary];
    updated[dayIndex].activities[time].splice(activityIndex, 1);
    setItinerary(updated);
  };

  const addActivity = (dayIndex, time) => {
    const title = prompt('Enter activity title:');
    const description = prompt('Enter activity description:');
    if (title && description) {
      const updated = [...itinerary];
      updated[dayIndex].activities[time].push({ title, description });
      setItinerary(updated);
    }
  };

  return (
    <div className="space-y-12">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/60 backdrop-blur-lg border border-[#B6A6CA] p-8 rounded-2xl shadow-xl space-y-6 transition-all"
      >
        <h2 className="text-3xl font-bold text-center text-[#003249] mb-6">
          🗺️ Plan Your Trip
        </h2>

        <input
          type="text"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          placeholder="📍 Destination"
          className="w-full p-3 border border-[#A09ABC] rounded-lg focus:ring-2 focus:ring-[#B6A6CA] focus:outline-none transition"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="p-3 border border-[#A09ABC] rounded-lg focus:ring-2 focus:ring-[#B6A6CA] focus:outline-none transition"
            required
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="p-3 border border-[#A09ABC] rounded-lg focus:ring-2 focus:ring-[#B6A6CA] focus:outline-none transition"
            required
          />
        </div>

        <input
          type="number"
          min={1}
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          placeholder="👨‍👩‍👧‍👦 Number of People"
          className="w-full p-3 border border-[#A09ABC] rounded-lg focus:ring-2 focus:ring-[#B6A6CA] focus:outline-none transition"
          required
        />

        <input
          type="text"
          value={suggestedPlaces}
          onChange={(e) => setSuggestedPlaces(e.target.value)}
          placeholder="🏞️ Suggested Places (comma separated)"
          className="w-full p-3 border border-[#A09ABC] rounded-lg focus:ring-2 focus:ring-[#B6A6CA] focus:outline-none transition"
        />

        <button
          type="submit"
          className="w-full bg-[#003249] hover:bg-[#005B82] text-white font-semibold py-3 px-6 rounded-xl text-lg transition duration-200 ease-in-out"
        >
          {loading ? '✈️ Generating...' : '✈️ Generate Itinerary'}
        </button>
      </form>

      {/* Weather Card */}
      {weather && (
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-[#A09ABC]">
          <h2 className="text-2xl font-semibold text-[#003249] mb-4">🌤️ Weather Forecast</h2>
          <p className="text-lg font-medium">{weather.city}</p>
          <p className="text-5xl font-extrabold text-[#003249]">{weather.temp}°</p>
          <p className="text-md italic text-gray-600">{weather.description}</p>
          <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-gray-800">
            <p>💨 Wind: {weather.windSpeed} m/s</p>
            <p>🧭 Direction: {weather.windDirection}°</p>
            <p>💧 Humidity: {weather.humidity}%</p>
            <p>🔆 Max Temp: {weather.maxTemp}°</p>
            <p>❄️ Min Temp: {weather.minTemp}°</p>
            <p>🌡️ Feels Like: {weather.feelsLike}°</p>
            <p>🌊 Sea Level: {weather.seaLevel} hPa</p>
            <p>👁️ Visibility: {weather.visibility} km</p>
          </div>
        </div>
      )}

      {/* Itinerary Cards */}
      <div className="space-y-8">
        {itinerary.map((day, dayIndex) => (
          <div
            key={dayIndex}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-[#A09ABC]"
          >
            <h3 className="text-2xl font-semibold text-[#003249] mb-4">🗓️ {day.day}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {['morning', 'afternoon', 'evening'].map((time) => (
                <div key={time}>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-lg font-bold capitalize text-[#007EA7]">{time}</h4>
                    <button
                      className="text-sm text-blue-500 hover:underline"
                      onClick={() => addActivity(dayIndex, time)}
                    >
                      ➕ Add
                    </button>
                  </div>
                  <ul className="space-y-3 text-[#003249]">
                    {(day.activities[time] || []).map((activity, i) => (
                      <li key={i} className="flex justify-between items-start gap-3 bg-[#F0F4F8] p-3 rounded-lg">
                        <div className="flex-1 space-y-1">
                          <input
                            className="w-full font-semibold bg-transparent border-b border-[#B6A6CA] focus:outline-none"
                            defaultValue={activity.title}
                            onBlur={(e) =>
                              updateActivity(dayIndex, time, i, e.target.value, activity.description)
                            }
                          />
                          <textarea
                            className="w-full text-sm bg-transparent border-b border-[#D5CFE1] focus:outline-none"
                            defaultValue={activity.description}
                            onBlur={(e) =>
                              updateActivity(dayIndex, time, i, activity.title, e.target.value)
                            }
                          />
                        </div>
                        <button
                          onClick={() => deleteActivity(dayIndex, time, i)}
                          className="text-red-500 font-bold hover:text-red-700"
                        >
                          ✖
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Cuisine Card */}
      {cuisine.length > 0 && (
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-[#A09ABC]">
          <h2 className="text-2xl font-bold text-[#003249] mb-4">🍱 Local Cuisine</h2>
          <ul className="list-disc pl-5 text-[#003249] space-y-1">
            {cuisine.map((item, index) => (
              <li key={index} className="text-lg">🍽️ {item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
