import { Link } from "react-router-dom"
import "../components/styles.css"

function Master() {
    return (
        <>
            <div className="page-background page-master">
                <div className="head">
                    <Link to="/" >Main</Link>
                    <Link to="/temperature" >🌡️ Weather</Link>
                    <Link to="/population" >👥 Population</Link>
                    <Link to="/gender" >⚖️ Gender</Link>
                    <Link to="/education" >📚 Education</Link>
                    <Link to="/water" >🌊 Water</Link>
                    <Link to="/recipe" >🍽️ Recipe</Link>
                    
                    <br></br>
                    <h3>Welcome to API access via Axios!!!!</h3>
                </div>
            </div>
        </>
    )
}

export default Master