import useLocalStorage from "./useLocalStorage.js";

function useFavorites() {
  const [favoriteIds, setFavoriteIds] =
    useLocalStorage("favorite-product-ids", []);

  function toggleFavorite(productId) {
    setFavoriteIds((currentIds) => {
      if (currentIds.includes(productId)) {
        return currentIds.filter(
          (id) => id !== productId
        );
      }

      return [...currentIds, productId];
    });
  }

  return {
    favoriteIds,
    toggleFavorite,
  };
}

export default useFavorites;