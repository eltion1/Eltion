import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from "react-native";
import { CartContext } from "../store/CartContext";

export default function ProfileScreen() {
  const { clearCart } = useContext(CartContext);

  const handleClearCart = () => {
    Alert.alert(
      "Clear Cart",
      "Are you sure you want to remove all items from the cart?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Yes", onPress: () => clearCart() },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "This feature is coming soon!");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "You have been logged out.");
  };

  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }} // Foto shembull nga interneti
          style={styles.avatar}
        />
        <Text style={styles.name}>Eltion Biba</Text>
        <Text style={styles.email}>eltionbiba@gmail.com</Text>
      </View>

      {/* Buttons */}


      {/* Extra Info */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Phone:</Text>
        <Text style={styles.value}>+383 45 371 159</Text>

        <Text style={styles.label}>Address:</Text>
        <Text style={styles.value}>Ferizaj, Kosovo</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { alignItems: "center", paddingVertical: 30, backgroundColor: "#f2f2f2" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold" },
  email: { fontSize: 16, color: "gray" },
  buttons: { marginTop: 20, paddingHorizontal: 20 },
  button: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  infoBox: { marginTop: 20, padding: 20, backgroundColor: "#f9f9f9", borderRadius: 10, marginHorizontal: 20 },
  label: { fontWeight: "600", marginTop: 5, color: "#333" },
  value: { fontSize: 16, marginBottom: 5, color: "#555" },
});
