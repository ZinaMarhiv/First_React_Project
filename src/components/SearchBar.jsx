import PropTypes from "prop-types";

function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor="product-search">
        Search products
      </label>
      <div className="search-input-wrap">
        <input
          id="product-search"
          className="text-input"
          type="search"
          placeholder="Search by name or description"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </div>
  );
}

SearchBar.propTypes = {
  onSearchChange: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
};

export default SearchBar;
