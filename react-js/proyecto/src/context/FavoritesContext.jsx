import { createContext, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(product) {
    const existe = favorites.find(
      (item) => item.id === product.id
    );

    if (existe) {
      setFavorites(
        favorites.filter((item) => item.id !== product.id)
      );
    } else {
      setFavorites([...favorites, product]);
    }
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}