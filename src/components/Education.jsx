import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { formatIndianNumbers } from "../utils/formatters";
import "../components/styles.css";

const Education = () => {
    const [educationData, setEducationData] = useState(null);
    const [country, setCountry] = useState("");
    const [displayData, setDisplayData] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleProceed = () => {
        if (country.trim() === "") {
            alert("Please enter a country name");
            return;
        }
        fetchEducationData(country);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getEducationClass = (literacy) => {
        if (literacy >= 95) {
            return "data-very-high";
        } else if (literacy >= 80) {
            return "data-high";
        } else if (literacy >= 60) {
            return "data-medium";
        } else {
            return "data-low";
        }
    };

    const getEducationEmoji = (literacy) => {
        if (literacy >= 95) {
            return "📚";
        } else if (literacy >= 80) {
            return "✏️";
        } else if (literacy >= 60) {
            return "📖";
        } else {
            return "🎓";
        }
    };

    const fetchEducationData = (countryName) => {
        setLoading(true);

        axios.get(`https://restcountries.com/v3.1/name/${countryName}`)
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const data = res.data[0];
                    setEducationData({
                        country: data.name.common,
                        capital: data.capital ? data.capital[0] : "N/A",
                        languages: data.languages ? Object.values(data.languages).join(", ") : "N/A",
                        region: data.region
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
        <div className="page-background page-education">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Education & Languages</h3>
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
                        {loading ? "Loading..." : "Get Education Info"}
                    </button>
                </div>

                {displayData && educationData && (
                    <div className={`temp-display data-high`}>
                        <h1 className="temp-text">
                            📚 {educationData.country}
                        </h1>
                        <p className="data-info">Capital: {educationData.capital}</p>
                        <p className="data-info">Languages: {educationData.languages}</p>
                        <p className="data-info">Region: {educationData.region}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Education;
