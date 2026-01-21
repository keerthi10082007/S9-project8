import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const FoodRecipe = () => {
    const [recipe, setRecipe] = useState(null);
    const [ingredient, setIngredient] = useState("");
    const [displayData, setDisplayData] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleProceed = () => {
        if (ingredient.trim() === "") {
            alert("Please enter an ingredient name");
            return;
        }
        fetchRecipe(ingredient);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleProceed();
        }
    };

    const getRecipeClass = (mealType) => {
        if (mealType && mealType.toLowerCase().includes("dessert")) {
            return "data-very-high";
        } else if (mealType && mealType.toLowerCase().includes("pasta")) {
            return "data-high";
        } else if (mealType && mealType.toLowerCase().includes("vegetarian")) {
            return "data-medium";
        } else {
            return "data-low";
        }
    };

    const getRecipeEmoji = (mealType) => {
        if (mealType && mealType.toLowerCase().includes("dessert")) {
            return "🍰";
        } else if (mealType && mealType.toLowerCase().includes("pasta")) {
            return "🍝";
        } else if (mealType && mealType.toLowerCase().includes("vegetarian")) {
            return "🥗";
        } else {
            return "🍽️";
        }
    };

    const fetchRecipe = (ingredientName) => {
        setLoading(true);

        axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`)
            .then(res => {
                if (res.data.meals && res.data.meals.length > 0) {
                    const randomMeal = res.data.meals[Math.floor(Math.random() * res.data.meals.length)];
                    setRecipe({
                        name: randomMeal.strMeal,
                        image: randomMeal.strMealThumb,
                        id: randomMeal.idMeal
                    });
                    setDisplayData(true);
                } else {
                    alert("No recipes found for this ingredient.");
                    setDisplayData(false);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                alert("Error fetching recipe. Please try again.");
                setDisplayData(false);
                setLoading(false);
            });
    };

    return (
        <div className="page-background page-recipe">
            <div className="head">
                <Link to="/">Main Page</Link>
                <Link to="/temperature">Weather Page</Link>
                <br />
                <h3>Food Recipe Finder</h3>
            </div>

            <br />

            <div className="weather-container">
                <div className="input-section">
                    <input
                        type="text"
                        value={ingredient}
                        onChange={(e) => setIngredient(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter ingredient name..."
                        className="city-input"
                    />
                    <button 
                        onClick={handleProceed}
                        disabled={loading}
                        className="proceed-btn"
                    >
                        {loading ? "Loading..." : "Find Recipe"}
                    </button>
                </div>

                {displayData && (
                    <div className={`temp-display ${getRecipeClass(recipe.name)}`}>
                        <h1 className="temp-text">
                            🍽️ {recipe.name}
                        </h1>
                        <img src={recipe.image} alt={recipe.name} className="recipe-image" />
                    </div>
                )}
            </div>
        </div>
    );
};

export default FoodRecipe;
