import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addItem, clearCart, removeItem } from "../store/cartSlice";

export default function CartScreen() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.total}>Total Harga: Rp {totalPrice}</Text>
      <Button
        title="Kosongkan Keranjang"
        color="red"
        onPress={() => dispatch(clearCart())}
      />

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>
              {item.name} (x{item.quantity})
            </Text>
            <View style={{ flexDirection: "row" }}>
              <Button title="+" onPress={() => dispatch(addItem(item))} />
              <Button title="-" onPress={() => dispatch(removeItem(item))} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  total: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
  },
});
