function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = [];

  for (let number = 1; number <= totalPages; number += 1) {
    pageNumbers.push(number);
  }

  const handlePrevious = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <div className="t4-pagination">
      <button
        type="button"
        className="t4-page-button"
        onClick={handlePrevious}
        disabled={page === 1}
      >
        ← Prev
      </button>

      <div className="t4-page-numbers">
        {pageNumbers.map((number) => (
          <button
            type="button"
            key={number}
            className={`t4-page-number ${
              page === number ? 't4-active-page' : ''
            }`}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="t4-page-button"
        onClick={handleNext}
        disabled={page === totalPages}
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;