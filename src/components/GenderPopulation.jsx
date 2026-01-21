import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { formatIndianNumbers } from "../utils/formatters";
import "../components/styles.css";

const GenderPopulation = () => {
    const [genderData, setGenderData] = useState(null);
    const [country, setCountry] = useState("");
    const [displayData, setDisplayData] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleProceed = () => {
        if (country.trim() === "") {
            alert("Please enter a country name");
            return;
        }
        fetchGenderData(country);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getGenderClass = (malePercentage) => {
        if (malePercentage > 55) {
            return "data-very-high";
        } else if (malePercentage > 52) {
            return "data-high";
        } else if (malePercentage > 48) {
            return "data-medium";
        } else {
            return "data-low";
        }
    };

    const getGenderEmoji = (malePercentage) => {
        if (malePercentage > 52) {
            return "👨";
        } else if (malePercentage < 48) {
            return "👩";
        } else {
            return "⚖️";
        }
    };

    const fetchGenderData = (countryName) => {
        setLoading(true);

        axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const data = res.data[0];
                    setGenderData({
                        country: data.name.common,
                        population: data.population,
                        region: data.region,
                        capital: data.capital ? data.capital[0] : "N/A"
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
        <div className="page-background page-gender">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Gender Population Ratio</h3>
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
                        {loading ? "Loading..." : "Get Gender Ratio"}
                    </button>
                </div>

                {displayData && genderData && (
                    <div className={`temp-display data-medium`}>
                        <h1 className="temp-text">
                            ⚖️ {genderData.country}
                        </h1>
                        <p className="data-info">Capital: {genderData.capital}</p>
                        <p className="data-info">Population: {formatIndianNumbers(genderData.population)}</p>
                        <p className="data-info">Region: {genderData.region}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GenderPopulation;
