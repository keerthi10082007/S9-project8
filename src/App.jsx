import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Master from "./components/Master"
import Temperature from "./components/Temperature"
import Population from "./components/Population"
import GenderPopulation from "./components/GenderPopulation"
import Education from "./components/Education"
import WaterResources from "./components/WaterResources"
import FoodRecipe from "./components/FoodRecipe"

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/temperature" element={<Temperature />} />
          <Route path="/population" element={<Population />} />
          <Route path="/gender" element={<GenderPopulation />} />
          <Route path="/education" element={<Education />} />
          <Route path="/water" element={<WaterResources />} />
          <Route path="/recipe" element={<FoodRecipe />} />         
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App