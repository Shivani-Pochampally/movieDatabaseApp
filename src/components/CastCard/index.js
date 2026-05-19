const CastCard = props => {
  const {castData} = props

  const {originalName, profilePath, character} = castData

  return (
    <div>
      <img src={profilePath} alt={originalName} />

      <p>{originalName}</p>

      <p>{character}</p>
    </div>
  )
}

export default CastCard
