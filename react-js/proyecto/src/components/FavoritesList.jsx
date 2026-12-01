import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function FavoritesList() {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  return (
    <div>
      <h2>Mis favoritos</h2>

      {favorites.length === 0 && (
        <p>Todavía no tenés productos favoritos.</p>
      )}

      {favorites.map((product) => (
        <div key={product.id}>
          <img
            src={product.thumbnail}
            alt={product.title}
            width="100"
          />

          <h3>{product.title}</h3>
          <p>Precio: ${product.price}</p>

          <button onClick={() => toggleFavorite(product)}>
            Quitar de favoritos
          </button>
        </div>
      ))}
    </div>
  );
}

