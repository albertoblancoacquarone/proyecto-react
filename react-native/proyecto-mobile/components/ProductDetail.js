import { View, Text, Image, StyleSheet, Pressable } from "react-native";

function ProductDetail({ product, onVolver }) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onVolver}>
        <Text style={styles.back}>← Volver</Text>
      </Pressable>

      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>{product.title}</Text>

      <Text>{product.description}</Text>

      <Text style={styles.price}>${product.price}</Text>

      <Text>Marca: {product.brand}</Text>
      <Text>Categoría: {product.category}</Text>
      <Text>Stock: {product.stock}</Text>
      <Text>Calificación: {product.rating}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
  },

  back: {
    fontSize: 16,
    color: "blue",
    marginBottom: 15,
  },

  image: {
    width: "100%",
    height: 220,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
    color: "green",
  },
});

export default ProductDetail;