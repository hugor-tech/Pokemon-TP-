import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'

function PokeDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const numericId = parseInt(id, 10)

  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    api.get(`/pokemon/${numericId}`)
      .then((res) => {
        setPokemon(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError("Pokémon introuvable")
        setLoading(false)
      })
  }, [numericId])

  if (loading) return <p>Chargement...</p>
  if (error) return <p className="error-text">{error}</p>
  if (!pokemon) return null

  const prevId = numericId > 1 ? numericId - 1 : null
  const nextId = numericId < 1025 ? numericId + 1 : null

  return (
    <div className="details-container">
      <div className="details-nav">
        {prevId ? (
          <button
            type="button"
            className="detail-btn"
            onClick={() => navigate(`/poke/${prevId}`)}
          >
            ◄ Précédent (# {prevId})
          </button>
        ) : <span />}

        <button
          type="button"
          className="detail-btn"
          onClick={() => navigate('/')}
        >
          Retour à l'accueil
        </button>

        {nextId ? (
          <button
            type="button"
            className="detail-btn"
            onClick={() => navigate(`/poke/${nextId}`)}
          >
            Suivant (# {nextId}) ►
          </button>
        ) : <span />}
      </div>

      <h1 className="capitalize-title">{pokemon.name} (# {pokemon.id})</h1>
      <img src={pokemon.sprites?.front_default} alt={pokemon.name} className="details-sprite" />

      <div className="details-meta">
        <p><strong>Poids :</strong> {pokemon.weight}</p>
        <p><strong>Taille :</strong> {pokemon.height}</p>
        <p><strong>Types :</strong> {pokemon.types.map((t) => t.type.name).join(', ')}</p>
      </div>

      <h2>Statistiques</h2>
      <ul className="details-list">
        {pokemon.stats.map((s) => (
          <li key={s.stat.name} className="capitalize-item">
            {s.stat.name} : <strong>{s.base_stat}</strong>
          </li>
        ))}
      </ul>

      <h2>Capacités (Moveset)</h2>
      <ul className="details-list">
        {pokemon.moves.slice(0, 10).map((m) => (
          <li key={m.move.name} className="capitalize-item">
            {m.move.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PokeDetails