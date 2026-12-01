import { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Pressable,
} from "react-native";

import axios from "axios";

import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import ProductDetail from "./components/ProductDetail";
import FavoritesList from "./components/FavoritesList";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState("catalog");

  // Obtener productos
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
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log(error);
        setError("Error al obtener los productos");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [search]);

  // Agregar o quitar favoritos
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
    <View style={styles.container}>
      <Text style={styles.title}>Product Explorer</Text>

      {/* Navegación */}
      <View style={styles.navigation}>
        <Pressable
          style={styles.navButton}
          onPress={() => {
            setView("catalog");
            setSelectedProduct(null);
          }}
        >
          <Text style={styles.navText}>Productos</Text>
        </Pressable>

        <Pressable
          style={styles.navButton}
          onPress={() => {
            setView("favorites");
            setSelectedProduct(null);
          }}
        >
          <Text style={styles.navText}>
            Favoritos ({favorites.length})
          </Text>
        </Pressable>
      </View>

      {view === "catalog" ? (
        <>
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          {loading && <ActivityIndicator size="large" />}

          {error !== "" && <Text>{error}</Text>}

          {!loading && !error && (
            selectedProduct ? (
              <ProductDetail
                product={selectedProduct}
                onVolver={() => setSelectedProduct(null)}
              />
            ) : (
              <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <View>
                    <Pressable
                      onPress={() => setSelectedProduct(item)}
                    >
                      <ProductCard
                        product={item}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                      />
                    </Pressable>
                  </View>
                )}
                ListEmptyComponent={
                  <Text>No se encontraron productos.</Text>
                }
              />
            )
          )}
        </>
      ) : (
        <FavoritesList
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f5f7",
    padding: 20,
    paddingTop: 50,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },

  navigation: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  navButton: {
    backgroundColor: "#222",
    padding: 12,
    borderRadius: 6,
  },

  navText: {
    color: "white",
  },
});
