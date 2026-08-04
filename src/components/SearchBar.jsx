function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-section">
      <label htmlFor="productSearch">
        Search products
      </label>

      <input
        id="productSearch"
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
      />
    </div>
  );
}

export default SearchBar;