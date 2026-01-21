import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { formatIndianNumbers } from "../utils/formatters";
import "../components/styles.css";

const Population = () => {
    const [population, setPopulation] = useState(null);
    const [country, setCountry] = useState("");
    const [displayData, setDisplayData] = useState(false);
    const [loading, setLoading] = useState(false);
    const [countryData, setCountryData] = useState(null);

    const handleProceed = () => {
        if (country.trim() === "") {
            alert("Please enter a country name");
            return;
        }
        fetchPopulation(country);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getPopulationClass = (pop) => {
        if (pop >= 1000000000) {
            return "data-very-high";
        } else if (pop >= 100000000) {
            return "data-high";
        } else if (pop >= 10000000) {
            return "data-medium";
        } else {
            return "data-low";
        }
    };

    const getPopulationEmoji = (pop) => {
        if (pop >= 1000000000) {
            return "🌍";
        } else if (pop >= 100000000) {
            return "👥";
        } else if (pop >= 10000000) {
            return "👫";
        } else {
            return "👤";
        }
    };

    const fetchPopulation = (countryName) => {
        setLoading(true);

        axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const data = res.data[0];
                    const pop = data.population || 0;
                    setPopulation(pop);
                    setCountryData(data.name.common);
                    setDisplayData(true);
                } else {
                    alert("No data found. Please try another country.");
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
        <div className="page-background page-population">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Population Data Viewer</h3>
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
                        {loading ? "Loading..." : "Get Population"}
                    </button>
                </div>

                {displayData && population !== null && (
                    <div className={`temp-display ${getPopulationClass(population)}`}>
                        <h1 className="temp-text">
                            {getPopulationEmoji(population)} {countryData}
                        </h1>
                        <p className="data-info">Population: {formatIndianNumbers(population)}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Population;
