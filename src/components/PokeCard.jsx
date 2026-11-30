import { useNavigate } from 'react-router-dom'

function PokeCard({ pokemon }) {
  const navigate = useNavigate()
  const id = pokemon.url.split('/').filter(Boolean).pop()
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

  return (
    <div className="poke-card">
      <img src={imageUrl} alt={pokemon.name} className="poke-card-img" />
      <h3 className="poke-card-title">{pokemon.name}</h3>
      <button type="button" className="card-btn" onClick={() => navigate(`/poke/${id}`)}>
        Voir détails
      </button>
    </div>
  )
}

export default PokeCard