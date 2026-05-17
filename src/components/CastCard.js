const CastCard = props => {
  const {cast} = props

  return (
    <div className="cast-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${cast.profile_path}`}
        alt={cast.original_name}
        className="cast-image"
      />

      <h2>{cast.original_name}</h2>

      <p>{cast.character}</p>
    </div>
  )
}

export default CastCard
