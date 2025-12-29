import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

const categories = ["PS5", "PS4", "Accessories", "Laptops"];

export default function CategoryScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>Categories</Text>
      {categories.map(cat => (
        <TouchableOpacity key={cat} onPress={() => navigation.navigate("Home", { screen: "Home", params: { category: cat } })} style={{ padding: 12, backgroundColor: "#fff", marginBottom: 8, borderRadius: 6 }}>
          <Text>{cat}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
