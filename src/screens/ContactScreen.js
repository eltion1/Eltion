import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      <TouchableOpacity onPress={() => Linking.openURL("tel:+38344123456")}>
        <Text style={styles.item}>📞 Phone: +383 44 123 456</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => Linking.openURL("mailto:info@gamestore.com")}>
        <Text style={styles.item}>📧 Email: info@gamestore.com</Text>
      </TouchableOpacity>

      <Text style={styles.item}>📍 Location: Ferizaj, Kosovo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  item: { fontSize: 20, marginVertical: 12 },
});
