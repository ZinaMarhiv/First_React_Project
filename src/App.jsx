import { Routes, Route } from "react-router-dom";
import CartPage from "./pages/CartPage.jsx";
import AppHeader from "./components/AppHeader.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {
  return (
    <>
      <AppHeader />

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route
          path="/favorites"
          element={<FavoritesPage />}
        />
        <Route
          path="/products/:id"
          element={<ProductDetailsPage />}
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;