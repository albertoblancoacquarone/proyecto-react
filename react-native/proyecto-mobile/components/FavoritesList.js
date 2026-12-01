import { View, Text, FlatList, StyleSheet } from "react-native";
import ProductCard from "./ProductCard";

function FavoritesList({ favorites, toggleFavorite }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis favoritos</Text>

      {favorites.length === 0 ? (
        <Text>No tenés productos favoritos.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
});

export default FavoritesList;