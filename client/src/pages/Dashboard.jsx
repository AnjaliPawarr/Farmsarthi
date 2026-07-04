import DashboardChart from "../components/DashboardChart";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    totalFarmers: 0,
    totalCrops: 0,
  });

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [marketPrices, setMarketPrices] = useState([]);
  const [crops, setCrops] = useState([]);
  const [city, setCity] = useState("Bhopal");

  useEffect(() => {
    fetchStats();
    fetchMarketPrices();
    fetchCrops();
  }, []);

  useEffect(() => {
    fetchWeather();
    fetchForecast();
  }, [city]);

  // =======================
  // Dashboard Stats
  // =======================
  const fetchStats = async () => {
    try {
      const res = await API.get("/dashboard/stats");

      setStats({
        totalFarmers: res.data.totalFarmers,
        totalCrops: res.data.totalCrops,
      });
    } catch (error) {
      console.log(error);
    }
  };

  // =======================
  // Current Weather
  // =======================
  const fetchWeather = async () => {
    try {
      const res = await API.get(`/weather?city=${city}`);
      setWeather(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // =======================
  // 5 Day Forecast
  // =======================
  const fetchForecast = async () => {
    try {
      const res = await API.get(`/weather/forecast?city=${city}`);

      const dailyForecast = res.data.list.filter(
        (_, index) => index % 8 === 0
      );

      setForecast(dailyForecast.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  };

  // =======================
  // Current Location
  // =======================
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const weatherRes = await API.get(
            `/weather/location?lat=${latitude}&lon=${longitude}`
          );

          setWeather(weatherRes.data);

          const forecastRes = await API.get(
            `/weather/forecast/location?lat=${latitude}&lon=${longitude}`
          );

          const dailyForecast = forecastRes.data.list.filter(
            (_, index) => index % 8 === 0
          );

          setForecast(dailyForecast.slice(0, 5));

          setCity(weatherRes.data.name);

        } catch (error) {
          console.log(error);
        }
      },
      () => {
        alert("Location permission denied.");
      }
    );
  };

  // =======================
  // Market Prices
  // =======================
  const fetchMarketPrices = async () => {
    try {
      const res = await API.get("/market");
      setMarketPrices(res.data.prices);
    } catch (error) {
      console.log(error);
    }
  };

  // =======================
  // Crops
  // =======================
  const fetchCrops = async () => {
    try {
      const res = await API.get("/crops");
      setCrops(res.data.crops);
    } catch (error) {
      console.log(error);
    }
  };

  // =======================
  // Logout
  // =======================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };
  return (
    <div className="min-h-screen bg-green-100">

      {/* Header */}
      <div className="bg-green-700 text-white flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold">
          🌾 FarmSarthi Dashboard
        </h1>

        <div className="flex gap-3">

          <button
            onClick={() => navigate("/profile")}
            className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded"
          >
            Profile
          </button>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded"
          >
            Logout
          </button>

        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-10">

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-xl font-bold text-green-700">
              👨‍🌾 Total Farmers
            </h2>

            <p className="text-5xl font-bold mt-5">
              {stats.totalFarmers}
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-xl font-bold text-green-700">
              🌾 Total Crops
            </h2>

            <p className="text-5xl font-bold mt-5">
              {stats.totalCrops}
            </p>
          </div>

        </div>

        {/* Weather */}
        <div className="bg-white shadow-lg rounded-lg p-8 mt-8">

          <div className="flex justify-between items-center mb-5">

            <h2 className="text-2xl font-bold text-green-700">
              🌦 Today's Weather
            </h2>

            <button
              onClick={getCurrentLocation}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              📍 Current Location
            </button>

          </div>

          {weather ? (

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

              <div>
                <strong>📍 City</strong>
                <p>{weather.name}</p>
              </div>

              <div>
                <strong>🌡 Temperature</strong>
                <p>{weather.main.temp} °C</p>
              </div>

              <div>
                <strong>☁ Weather</strong>
                <p>{weather.weather[0].main}</p>
              </div>

              <div>
                <strong>💧 Humidity</strong>
                <p>{weather.main.humidity}%</p>
              </div>

              <div>
                <strong>💨 Wind</strong>
                <p>{weather.wind.speed} m/s</p>
              </div>

              <div>
                <strong>👁 Visibility</strong>
                <p>{weather.visibility / 1000} km</p>
              </div>

            </div>

          ) : (
            <p>Loading Weather...</p>
          )}

        </div>

        {/* Forecast */}

        <div className="bg-white shadow-lg rounded-lg p-8 mt-8">

          <h2 className="text-2xl font-bold text-green-700 mb-6">
            🌤 5-Day Forecast
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

            {forecast.map((day, index) => (

              <div
                key={index}
                className="bg-green-50 rounded-lg p-4 text-center shadow"
              >

                <h3 className="font-bold">
                  {new Date(day.dt_txt).toLocaleDateString()}
                </h3>

                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt=""
                  className="mx-auto"
                />

                <p className="text-xl font-bold">
                  {day.main.temp}°C
                </p>

                <p>{day.weather[0].main}</p>

                <p>💧 {day.main.humidity}%</p>

              </div>

            ))}

          </div>

        </div>

        {/* Market Prices */}

        <div className="bg-white shadow-lg rounded-lg p-8 mt-8">

          <h2 className="text-2xl font-bold text-green-700 mb-5">
            📈 Today's Market Prices
          </h2>

          <table className="w-full border">

            <thead className="bg-green-700 text-white">

              <tr>
                <th className="p-3">Crop</th>
                <th>Market</th>
                <th>Price</th>
              </tr>

            </thead>

            <tbody>

              {marketPrices.map((item, index) => (

                <tr
                  key={index}
                  className="text-center border-b"
                >

                  <td className="p-3">{item.crop}</td>

                  <td>{item.market}</td>

                  <td className="font-bold text-green-700">
                    ₹ {item.price}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Dashboard Chart */}

        <DashboardChart crops={crops} />

        {/* User */}

        <div className="bg-white shadow-lg rounded-lg p-8 mt-8 mb-10">

          <h2 className="text-3xl font-bold mb-6">

            Welcome, {user?.name} 👋

          </h2>

          <p className="text-lg mb-3">

            📧 {user?.email}

          </p>

          <p className="text-lg">

            👤 {user?.role}

          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;