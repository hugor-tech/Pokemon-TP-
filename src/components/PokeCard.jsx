import { Link } from 'react-router-dom'

function PokeCard({ pokemon }) {
  const id = pokemon.url.split('/').filter(Boolean).pop()
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

  return (
    <div className="poke-card">
      <img src={imageUrl} alt={pokemon.name} className="poke-card-img" />
      <h3 className="poke-card-title">{pokemon.name}</h3>
      <Link to={`/poke/${id}`} className="card-btn">
        Voir détails
      </Link>
    </div>
  )
}

export default PokeCard