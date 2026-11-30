import Home from './pages/Home'
import PokeDetails from './pages/PokeDetails'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <nav className="nav-bar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/poke/1" className="nav-link">pokemon ID</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/poke/:id" element={<PokeDetails/>}/>
      </Routes>
    </>
  )
}

export default App