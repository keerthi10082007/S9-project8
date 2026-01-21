import React from "react";
import { Link } from "react-router-dom";
import "./header.css";

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to="/" className="logo-link">
                        📊 API Explorer
                    </Link>
                </div>

                <nav className="nav-menu">
                    <Link to="/" className="nav-link">
                        🏠 Home
                    </Link>
                    <Link to="/temperature" className="nav-link">
                        🌡️ Weather
                    </Link>
                    <Link to="/population" className="nav-link">
                        👥 Population
                    </Link>
                    <Link to="/gender" className="nav-link">
                        ⚖️ Gender
                    </Link>
                    <Link to="/education" className="nav-link">
                        📚 Education
                    </Link>
                    <Link to="/water" className="nav-link">
                        🌊 Water
                    </Link>
                    <Link to="/recipe" className="nav-link">
                        🍽️ Recipe
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
