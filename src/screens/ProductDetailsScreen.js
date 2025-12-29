import React, { useContext } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { CartContext } from "../store/CartContext";

export default function ProductDetailsScreen({ route }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      <Image source={product.image} style={styles.image} />

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <TouchableOpacity style={styles.btn} onPress={() => addToCart(product)}>
        <Text style={styles.btnText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  image: { width: "100%", height: 250, resizeMode: "contain" },
  name: { fontSize: 22, fontWeight: "bold", marginTop: 15 },
  price: { fontSize: 20, color: "#007AFF", marginVertical: 10 },
  desc: { fontSize: 15, color: "#555" },
  btn: { backgroundColor: "#bd0e9aff", padding: 15, borderRadius: 10 , marginTop: 20 },
  btnText: { color: "white", fontSize: 16, fontWeight: "bold", textAlign: "center" },
});
