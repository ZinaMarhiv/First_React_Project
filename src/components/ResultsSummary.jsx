import PropTypes from "prop-types";

function ResultsSummary({
  favoriteCount,
  query,
  resultCount,
  selectedCategory,
  showFavoritesOnly,
  sortLabel,
}) {
  return (
    <section className="results-summary" aria-live="polite">
      <div>
        <p className="eyebrow">Collection snapshot</p>
        <h2 className="section-title">Showing {resultCount} matching products</h2>
      </div>

      <div className="summary-pills" aria-label="Current filters">
        <span className="summary-pill">
          Search: {query.trim() ? query.trim() : "All products"}
        </span>
        <span className="summary-pill">Category: {selectedCategory}</span>
        <span className="summary-pill">Sort: {sortLabel}</span>
        <span className="summary-pill">
          Saved filter: {showFavoritesOnly ? "On" : "Off"}
        </span>
        <span className="summary-pill">Saved total: {favoriteCount}</span>
      </div>
    </section>
  );
}

ResultsSummary.propTypes = {
  favoriteCount: PropTypes.number.isRequired,
  query: PropTypes.string.isRequired,
  resultCount: PropTypes.number.isRequired,
  selectedCategory: PropTypes.string.isRequired,
  showFavoritesOnly: PropTypes.bool.isRequired,
  sortLabel: PropTypes.string.isRequired,
};

export default ResultsSummary;
