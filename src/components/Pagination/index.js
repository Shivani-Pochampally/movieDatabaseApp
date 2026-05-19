const Pagination = props => {
  const {page, onNextPage, onPrevPage} = props

  return (
    <div>
      <button type="button" onClick={onPrevPage}>
        Prev
      </button>

      <p>{page}</p>

      <button type="button" onClick={onNextPage}>
        Next
      </button>
    </div>
  )
}

export default Pagination
