import React, { useContext, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
  ActivityIndicator,
  Dimensions
} from "react-native";
import { CartContext } from "../store/CartContext";

const { width } = Dimensions.get("window");

export default function CartScreen() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!firstName || !lastName || !email || !phone) {
      Alert.alert("Error", "Please fill all the fields!");
      return;
    }

    // Basic email regex
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://192.168.0.109:3000/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, phone, cart }),
      });

      const data = await response.json();

      if (data.success) {
        Alert.alert(
          "Order Placed",
          `Thank you ${firstName} ${lastName}!\nYour order has been received.`,
          [{ text: "OK", onPress: () => clearCart() }]
        );
        setFirstName(""); setLastName(""); setEmail(""); setPhone("");
      } else {
        Alert.alert("Error", "Order failed!");
      }
    } catch (error) {
      Alert.alert("Error", "Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.cardImg} />
      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardPrice}>{item.price}€</Text>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.id)}>
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {cart.length === 0 ? (
        <Text style={{ textAlign: "center", marginVertical: 20 }}>Cart is empty</Text>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          style={{ marginBottom: 20 }}
        />
      )}

      <View style={styles.form}>
        <Text style={styles.formTitle}>Place Your Order</Text>
        <TextInput placeholder="First Name" value={firstName} onChangeText={setFirstName} style={styles.input} />
        <TextInput placeholder="Last Name" value={lastName} onChangeText={setLastName} style={styles.input} />
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" style={styles.input} />
        <TextInput placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />

        <TouchableOpacity style={[styles.orderBtn, loading && { backgroundColor: "#888" }]} onPress={handlePlaceOrder} disabled={loading}>
          {loading ? <ActivityIndicator color="#ffffffff" /> : <Text style= {styles.orderBtnText}>Place Order</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f9f9f9",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1E90FF",
    textAlign: "center",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  cardImg: {
    width: 180,
    height: 180,
    borderRadius: 12,
    resizeMode: "contain",
    marginRight: 15,
  },

  cardInfo: {
    flex: 1,
    justifyContent: "center",
  },

  cardName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },

  cardPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
    marginBottom: 5,
  },

  removeBtn: {
    backgroundColor: "#FF4C4C",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  removeBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  form: {
    marginTop: 25,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#a11a84ff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  input: {
    backgroundColor: "#f0f0f0ff",
    padding: 14,
    marginBottom: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
  },

  btn: {
    backgroundColor: "#ab3595ff", // purple-blue
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  orderBtn: {
    backgroundColor: "#7c1790ff",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    
    
  }
});
