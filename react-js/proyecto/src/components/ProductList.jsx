import ProductCard from "./ProductCard";

export default function ProductList({ products, onSeleccionar }) {
  if (products.length === 0) {
    return <p>No se encontraron productos.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </div>
  );
}


