import Home from './pages/Home'
import PokeDetails from './pages/PokeDetails'
import { Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const navigate = useNavigate()

  return (
    <>
      <nav className="nav-bar">
        <button type="button" className="nav-link" onClick={() => navigate('/')}>
          Home
        </button>
        <button type="button" className="nav-link" onClick={() => navigate('/poke/1')}>
          pokemon ID
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/poke/:id" element={<PokeDetails />} />
      </Routes>
    </>
  )
}

export default App