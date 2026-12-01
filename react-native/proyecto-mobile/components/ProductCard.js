import { View, Text, Image, StyleSheet, Pressable } from "react-native";

function ProductCard({ product, favorites, toggleFavorite }) {
  const esFavorito = favorites.some(
    (item) => item.id === product.id
  );

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        {product.title}
      </Text>

      <Text>Precio: ${product.price}</Text>
      <Text>Categoría: {product.category}</Text>
      <Text>Calificación: {product.rating}</Text>

      <Pressable
        style={styles.button}
        onPress={() => toggleFavorite(product)}
      >
        <Text style={styles.buttonText}>
          {esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },

  image: {
    width: "100%",
    height: 160,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 8,
  },

  button: {
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },
});

export default ProductCard;