import React, { useContext } from "react";
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { products } from "../data/products";
import { CartContext } from "../store/CartContext";
import Swiper from "react-native-swiper";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const { addToCart } = useContext(CartContext);

  const sliderImages = products.map(p => p.image);

  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>GAME STORE ELTIONI</Text>
      </View>

      {/* Slider */}
      <View style={{ height: 220, marginVertical: 10 }}>
        <Swiper autoplay showsPagination={false}>
          {sliderImages.map((img, idx) => (
            <Image key={idx} source={img} style={styles.sliderImg} />
          ))}
        </Swiper>
      </View>

      <Text style={styles.title}>Products</Text>

      <View style={styles.productList}>
        {products.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={styles.card}
            onPress={() => navigation.navigate("Details", { product: p })}
          >
            <Image source={p.image} style={styles.cardImg} />
            <Text style={styles.cardName}>{p.name}</Text>
            <Text style={styles.cardPrice}>{p.price}€</Text>
            <TouchableOpacity onPress={() => addToCart(p)} style={styles.addBtn}>
              <Text style={{color:"#ffffffff"}}>Add to Cart</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffffff" },

  /* HEADER */
  header: {
    backgroundColor: "#c114aaff", // blu i kaltër
    paddingVertical: 15,
    alignItems: "center",
    
  },
  headerText: {
    color: "#f1efefff",
    fontSize: 24,
    fontWeight: "bold",
  },

  sliderImg: { width: "40%", height: 220, resizeMode: "center", marginLeft: width * 0.3 / 1 },
  title: { fontSize: 22, fontWeight: "bold", margin: 10 },
  productList: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  card: { width: "45%", margin: 8, backgroundColor: "#f2f2f2", borderRadius: 10, padding: 8 },
  cardImg: { width: "100%", height: 180, resizeMode: "contain" },
  cardName: { fontWeight: "600", marginTop: 5 },
  cardPrice: { fontWeight: "bold", color: "green", marginTop: 2 },
  addBtn: { backgroundColor: "purple", padding: 5, marginTop: 5, borderRadius: 6, alignItems:"center" },
});
