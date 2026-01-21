import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { formatIndianNumbers, formatArea } from "../utils/formatters";
import "../components/styles.css";

const WaterResources = () => {
    const [waterData, setWaterData] = useState(null);
    const [country, setCountry] = useState("");
    const [displayData, setDisplayData] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleProceed = () => {
        if (country.trim() === "") {
            alert("Please enter a country name");
            return;
        }
        fetchWaterData(country);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getWaterClass = (area) => {
        if (area >= 10000000) {
            return "data-very-high";
        } else if (area >= 1000000) {
            return "data-high";
        } else if (area >= 100000) {
            return "data-medium";
        } else {
            return "data-low";
        }
    };

    const getWaterEmoji = (area) => {
        if (area >= 1000000) {
            return "🌊";
        } else if (area >= 100000) {
            return "💧";
        } else {
            return "🏞️";
        }
    };

    const fetchWaterData = (countryName) => {
        setLoading(true);

        axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const data = res.data[0];
                    const area = data.area || 0;
                    setWaterData({
                        country: data.name.common,
                        area: area,
                        region: data.region,
                        population: data.population,
                        coastline: data.coasts ? "Yes" : "No"
                    });
                    setDisplayData(true);
                } else {
                    alert("No data found.");
                    setDisplayData(false);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                alert("Country not found. Please try again.");
                setDisplayData(false);
                setLoading(false);
            });
    };

    return (
        <div className="page-background page-water">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Water Resources & Area</h3>
            </div>

            <br />

            <div className="weather-container">
                <div className="input-section">
                    <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter country name..."
                        className="city-input"
                    />
                    <button 
                        onClick={handleProceed}
                        disabled={loading}
                        className="proceed-btn"
                    >
                        {loading ? "Loading..." : "Get Water Data"}
                    </button>
                </div>

                {displayData && waterData && (
                    <div className={`temp-display ${getWaterClass(waterData.area)}`}>
                        <h1 className="temp-text">
                            {getWaterEmoji(waterData.area)} {waterData.country}
                        </h1>
                        <p className="data-info">Total Area: {formatArea(waterData.area)}</p>
                        <p className="data-info">Region: {waterData.region}</p>
                        <p className="data-info">Has Coastline: {waterData.coastline}</p>
                        <p className="data-info">Population: {formatIndianNumbers(waterData.population)}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WaterResources;
