import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function ProductCard({ product, onSeleccionar }) {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const esFavorito = favorites.some(
    (item) => item.id === product.id
  );

  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        width="150"
      />

      <h2>{product.title}</h2>

      <p>Precio: ${product.price}</p>
      <p>Categoría: {product.category}</p>
      <p>Calificación: {product.rating}</p>

      <button onClick={() => onSeleccionar(product)}>
        Ver detalles
      </button>

      <button onClick={() => toggleFavorite(product)}>
        {esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
      </button>
    </div>
  );
}

