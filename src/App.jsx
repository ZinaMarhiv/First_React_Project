import { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import ProductList from "./components/ProductList.jsx";
import products from "./data/products.js";

function App() {

  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);


  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  function toggleFavorite(productId) {
    setFavorites((currentFavorites) => {

      if (currentFavorites.includes(productId)) {
       
        return currentFavorites.filter((id) => id !== productId);
      
      }

      return [
        ...currentFavorites,
        productId,
      ];
    });
  }

  return (
    <main>
      <h1>Product Collection</h1>

      <SearchBar

        search={search}
        onSearchChange={setSearch}

      />

      <p className="search-text">
        Searching for: {search || "All Products"}
      </p>

      <ProductList
        products={filteredProducts}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}

export default App;
