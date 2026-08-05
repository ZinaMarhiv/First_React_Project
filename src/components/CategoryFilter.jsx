function CategoryFilter({
  categories,selectedCategory,onCategoryChange,
}) {
  return (
    <div className="category-filter">
      <label htmlFor="categorySelect">
        Filter by category
      </label>

      <select
        id="categorySelect"
        value={selectedCategory}
        onChange={(event) =>
        onCategoryChange(event.target.value)
        }
      >
        <option value="All">All categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;