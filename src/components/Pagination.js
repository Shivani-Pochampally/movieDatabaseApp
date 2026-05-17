const Pagination = props => {
  const {page, setPage} = props

  return (
    <div className="pagination">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <p>{page}</p>

      <button type="button" onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  )
}

export default Pagination
