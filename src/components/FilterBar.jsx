import PropTypes from "prop-types";
import CategoryFilter from "./CategoryFilter.jsx";
import SearchBar from "./SearchBar.jsx";

function FilterBar({
  activeFilterCount,
  categoryOptions,
  onCategoryChange,
  onClearFilters,
  onFavoritesOnlyChange,
  onSearchChange,
  onSortChange,
  searchQuery,
  selectedCategory,
  showFavoritesOnly,
  sortBy,
  sortOptions,
}) {
  return (
    <section className="panel" aria-label="Product filters">
      <div className="panel__header">
        <div>
          <p className="eyebrow">Smart filters</p>
          <h2 className="section-title">Find the right product faster</h2>
        </div>

        <div className="panel__actions">
          <span className="filter-count">{activeFilterCount} active</span>
          <button
            type="button"
            className="secondary-button"
            onClick={onClearFilters}
            disabled={activeFilterCount === 0}
          >
            Reset all
          </button>
        </div>
      </div>

      <div className="filters-grid">
        <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />

        <CategoryFilter
          categoryOptions={categoryOptions}
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />

        <div className="field-group">
          <label className="field-label" htmlFor="sort-select">
            Sort by
          </label>
          <select
            id="sort-select"
            className="select-input"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="toggle-row">
        <input
          className="toggle-row__input"
          type="checkbox"
          checked={showFavoritesOnly}
          onChange={onFavoritesOnlyChange}
        />
        <span className="toggle-row__indicator" aria-hidden="true" />
        <span className="toggle-row__label">Show saved items only</span>
      </label>
    </section>
  );
}

FilterBar.propTypes = {
  activeFilterCount: PropTypes.number.isRequired,
  categoryOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  onFavoritesOnlyChange: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onSortChange: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  selectedCategory: PropTypes.string.isRequired,
  showFavoritesOnly: PropTypes.bool.isRequired,
  sortBy: PropTypes.string.isRequired,
  sortOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default FilterBar;
