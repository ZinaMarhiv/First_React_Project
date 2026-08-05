import { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import ProductList from "./components/ProductList.jsx";
import products from "./data/products.js";
import CategoryFilter from "./components/CategoryFilter.jsx";

function App() {

  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = [ "All", ...new Set(products.map((product) => product.category)),];

  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});


  function toggleFavorite(productId) {
    setFavorites((currentFavorites) => {
      if (currentFavorites.includes(productId)) {
       
        return currentFavorites.filter((id) => id !== productId);
      
      }

      return [...currentFavorites, productId ];
    });
  }

  return (
    <main>
      <h1>Product Collection</h1>

      <SearchBar search={search} onSearchChange={setSearch} />

      <CategoryFilter
        categories={categories.filter((category) => category !== "All" )}
        selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} 
      />


      <p className="search-text">
        Searching for: {search || "All Products"} | Category: {selectedCategory}
      </p>

      <ProductList products={filteredProducts} favorites={favorites} onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default App;