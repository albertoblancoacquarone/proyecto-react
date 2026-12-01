export default function ProductDetail({ product, onVolver }) {
  return (
    <div>
      <button onClick={onVolver}>
        Volver al catálogo
      </button>

      <img
        src={product.thumbnail}
        alt={product.title}
        width="300"
      />

      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <p>Precio: ${product.price}</p>

      <p>Marca: {product.brand}</p>

      <p>Categoría: {product.category}</p>

      <p>Stock disponible: {product.stock}</p>

      <p>Calificación: {product.rating}</p>
    </div>
  );
}

