import { useState } from 'react';
import axios from 'axios';
import ItemList from './ItemList'; // Corrected import

export const Weather = () => {
  const [search, setSearch] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = "fac4fceb09522fc384f8af1821ce4c78";

  const fetchWeatherData = () => {
    if (!search) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError(""); 

    const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${apiKey}&units=metric`;

    axios
      .get(baseUrl)
      .then((response) => handleWeatherResponse(response))
      .catch((error) => handleError(error));
  };

  const handleWeatherResponse = (response) => {
    if (response.data.cod !== 200) {
      setError("City not found. Please try another city.");
      setWeatherData(null);
    } else {
      setWeatherData(response.data);
    }
    setLoading(false);
  };

  const handleError = (error) => {
    console.error("Error fetching weather data:", error);
    setError("An error occurred while fetching weather data.");
    setWeatherData(null);
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center p-6 space-y-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-600">Weather App</h1>
      
      <div className="flex space-x-4">
        <input
          type="text"
          placeholder="Search city"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={fetchWeatherData}
          className="px-6 py-3 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-xl text-gray-600">Loading...</p>}
      {error && <p className="text-xl text-red-500">{error}</p>}
      {!loading && !weatherData && !error && <p className="text-xl text-gray-600">Please search for a city</p>}

      {weatherData && (
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
          <ItemList weatherData={weatherData} />
        </div>
      )}
    </div>
  );
};

export default Weather;
