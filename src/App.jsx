import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Home from './Pages/Home'
import MealPlanner from './Pages/MealPlanner'


function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/meal-planner' element={<MealPlanner/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App