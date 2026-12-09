function Pagination({ page, onPrev, onNext, disablePrev, disableNext }) {
  return (
    <div className="pagination">
      <button
        type="button"
        className="page-btn"
        onClick={onPrev}
        disabled={disablePrev}
      >
        ◄ Précédent
      </button>

      <span className="page-info">Page {page}</span>

      <button
        type="button"
        className="page-btn"
        onClick={onNext}
        disabled={disableNext}
      >
        Suivant ►
      </button>
    </div>
  )
}

export default Pagination