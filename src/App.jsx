import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Home from './Pages/Home'
import MealPlanner from './Pages/MealPlanner'
import TodayPlan from "./Pages/TodayPlan";
import Favourites from './Pages/Favourites'
import NotFound from './Pages/NotFound'


function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/meal-planner' element={<MealPlanner/>}/>
      <Route path='/today-plan' element={<TodayPlan/>}/>
      <Route path='/favourites' element={<Favourites/>}/>
      <Route path='/*' element={<NotFound/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App