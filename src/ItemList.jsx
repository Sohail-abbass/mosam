import PropTypes from 'prop-types';

const ItemList = ({ weatherData }) => {
  if (!weatherData) return null;

  return (
    <div className="p-6 bg-blue-100 shadow-md rounded-lg">
      <h2 className="text-xl font-bold text-blue-900 mb-4">
        Weather for {weatherData.name}
      </h2>
      <ul className="space-y-2">
        <li className="flex justify-between">
          <span className="font-semibold">Temperature:</span> 
          <span>{weatherData.main.temp} °C</span>
        </li>
        <li className="flex justify-between">
          <span className="font-semibold">Feels Like:</span> 
          <span>{weatherData.main.feels_like} °C</span>
        </li>
        <li className="flex justify-between">
          <span className="font-semibold">Humidity:</span> 
          <span>{weatherData.main.humidity} %</span>
        </li>
        <li className="flex justify-between">
          <span className="font-semibold">Wind Speed:</span> 
          <span>{weatherData.wind.speed} m/s</span>
        </li>
        <li className="flex justify-between">
          <span className="font-semibold">Weather:</span> 
          <span className="capitalize">{weatherData.weather[0].description}</span>
        </li>
      </ul>
    </div>
  );
};

ItemList.propTypes = {
  weatherData: PropTypes.object.isRequired,
};

export default ItemList;
