function CategoryFilter({ categoryOptions, selectedCategory, onCategoryChange }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor="category-select">
        Category
      </label>

      <select
        id="category-select"
        className="select-input"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        {categoryOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}


export default CategoryFilter;
