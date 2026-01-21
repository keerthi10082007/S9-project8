import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {

    const [temp, setTemp] = useState(null);
    const [city, setCity] = useState("");
    const [displayTemp, setDisplayTemp] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleProceed = () => {
        if (city.trim() === "") {
            alert("Please enter a city name");
            return;
        }

        fetchTemperature(city);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getTemperatureClass = (temperature) => {
        if (temperature >= 30) {
            return "temp-hot";
        } else if (temperature >= 10 && temperature < 30) {
            return "temp-moderate";
        } else {
            return "temp-cold";
        }
    };

    const getTemperatureEmoji = (temperature) => {
        if (temperature >= 30) {
            return "🔥";
        } else if (temperature >= 10 && temperature < 30) {
            return "🌤️";
        } else {
            return "❄️";
        }
    };

    const fetchTemperature = (cityName) => {
        setLoading(true);

        // Step 1: City → Lat/Lon
        axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            { params: { name: cityName, count: 1 } }
        )
            .then(res => {
                const { latitude, longitude } = res.data.results[0];

                // Step 2: Weather
                return axios.get(
                    "https://api.open-meteo.com/v1/forecast",
                    {
                        params: {
                            latitude,
                            longitude,
                            current_weather: true
                        }
                    }
                );
            })
            .then(res => {
                setTemp(res.data.current_weather.temperature);
                setDisplayTemp(true);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                alert("City not found. Please try again.");
                setDisplayTemp(false);
                setLoading(false);
            });
    };

    return (
        <div className="page-background page-temperature">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Welcome to Weather API access via Axios!</h3>
            </div>

            <br />

            <div className="weather-container">
                <div className="input-section">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter city name..."
                        className="city-input"
                    />
                    <button 
                        onClick={handleProceed}
                        disabled={loading}
                        className="proceed-btn"
                    >
                        {loading ? "Loading..." : "Get Temperature"}
                    </button>
                </div>

                {displayTemp && (
                    <div className={`temp-display ${getTemperatureClass(temp)}`}>
                        <h1 className="temp-text">
                            {getTemperatureEmoji(temp)} {city.charAt(0).toUpperCase() + city.slice(1)}: {temp}°C
                        </h1>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Temperature;
