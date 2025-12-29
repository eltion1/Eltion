import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity onPress={() => onPress(product)} style={{
      width: "48%",
      marginVertical: 8,
      backgroundColor: "#fff",
      borderRadius: 8,
      padding: 8,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      elevation: 2
    }}>
      <Image source={{ uri: product.image }} style={{ width: "100%", height: 120, borderRadius: 6 }} />
      <Text style={{ fontWeight: "bold", marginTop: 6 }}>{product.name}</Text>
      <Text style={{ marginTop: 4 }}>{product.category}</Text>
      <Text style={{ marginTop: 6, fontSize: 16 }}>{product.price} €</Text>
    </TouchableOpacity>
  );
}
