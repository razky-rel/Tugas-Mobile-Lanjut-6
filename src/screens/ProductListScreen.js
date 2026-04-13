import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { products } from "../data/products";
import { addItem } from "../store/cartSlice";

export default function ProductListScreen() {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Harga: Rp {item.price}</Text>
            <Button
              title="Add to Cart"
              onPress={() => dispatch(addItem(item))}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  name: { fontSize: 18, fontWeight: "bold" },
});
