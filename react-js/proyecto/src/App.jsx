import { useState, useEffect, useMemo, useContext } from "react";
import axios from "axios";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import SortFilter from "./components/SortFilter";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import FavoritesList from "./components/FavoritesList";
import LifecycleExample from "./components/LifecycleExample";

import { FavoritesContext } from "./context/FavoritesContext";

function App() {
  // Productos y estados principales
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Búsqueda, categorías y ordenamiento
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  // Producto seleccionado
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Vista actual: catálogo o favoritos
  const [view, setView] = useState("catalog");

  // Mostrar u ocultar el ejemplo de ciclo de vida
  const [showExample, setShowExample] = useState(true);

  // Acceder a los favoritos del Context
  const { favorites } = useContext(FavoritesContext);

  // Obtener productos cuando cambia la búsqueda o categoría
  useEffect(() => {
    setLoading(true);
    setError("");
    setSelectedProduct(null);

    let url = "https://dummyjson.com/products";

    if (search.trim() !== "") {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`;
    }

    axios
      .get(url)
      .then((response) => {
        let result = response.data.products;

        // Filtrar por categoría
        if (category !== "") {
          result = result.filter(
            (product) => product.category === category
          );
        }

        setProducts(result);
      })
      .catch((error) => {
        console.log(error);
        setError("Error al obtener los productos.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [search, category]);

  // Obtener categorías
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log("Error al obtener categorías:", error);
      });
  }, []);

  // Ordenar productos
  const sortedProducts = useMemo(() => {
    let result = [...products];

    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, sort]);

  return (
    <div className="app">
      <Header />

      <nav>
        <button onClick={() => setView("catalog")}>
          Catálogo
        </button>

        <button onClick={() => setView("favorites")}>
          Favoritos ({favorites.length})
        </button>
      </nav>

      {view === "catalog" ? (
        <>
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            categories={categories}
            category={category}
            setCategory={setCategory}
          />

          <SortFilter
            sort={sort}
            setSort={setSort}
          />

          {loading && <p>Cargando productos...</p>}

          {error !== "" && <p>{error}</p>}

          {!loading && !error && (
            selectedProduct ? (
              <ProductDetail
                product={selectedProduct}
                onVolver={() => setSelectedProduct(null)}
              />
            ) : (
              <ProductList
                products={sortedProducts}
                onSeleccionar={setSelectedProduct}
              />
            )
          )}
        </>
      ) : (
        <FavoritesList />
      )}

      <hr />

      <button onClick={() => setShowExample(!showExample)}>
        {showExample ? "Ocultar ejemplo" : "Mostrar ejemplo"}
      </button>

      {showExample && <LifecycleExample />}
    </div>
  );
}

export default App;