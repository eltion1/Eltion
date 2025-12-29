import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Linking, Platform, Image } from "react-native";
import { WebView } from "react-native-webview";

const { width, height } = Dimensions.get("window");

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>About Us</Text>
        <Text style={styles.subtitle}>Discover GameStore</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.description}>
          At GameStore, our mission is to provide gamers with the ultimate shopping experience. We offer a wide range of high-quality gaming products, from consoles and accessories to the latest releases, all at competitive prices. We're committed to supporting the gaming community and fostering a passion for gaming worldwide.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.description}>
          Founded in 2023, GameStore started as a small passion project by a group of avid gamers who wanted to make gaming more accessible. Today, we've grown into a trusted destination for gamers in Kosovo and beyond, known for our excellent customer service and curated selection of products.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Team</Text>
        <Text style={styles.description}>
          Our dedicated team consists of gaming enthusiasts, tech experts, and customer service professionals who are passionate about what they do. We're here to help you find the perfect gaming setup and provide support every step of the way.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visit Us</Text>
        <Text style={styles.description}>
          Located in the heart of Ferizaj, Kosovo, our physical store is at Vllëzrit Gërvalla. Come visit us to explore our products in person and experience the GameStore difference!
        </Text>
        <View style={styles.mapContainer}>
          {Platform.OS === 'web' ? (
            <TouchableOpacity
              style={styles.mapTouchable}
              onPress={() => window.open('https://www.google.com/maps/search/?api=1&query=42.37125,21.155444', '_blank')}
            >
              <Image
                style={styles.mapImage}
                source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=42.37125,21.155444&zoom=15&size=400x200&markers=color:red%7C42.37125,21.155444&key=AIzaSyD4iE2xVSpkLLOXoyqT-RuPwURN3ddScAI' }}
                resizeMode="cover"
              />
              <View style={styles.mapOverlay}>
                <Text style={styles.mapOverlayText}>Tap to open in Google Maps</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <WebView
              style={styles.map}
              source={{
                uri: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.1234567890123!2d21.155444!3d42.37125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDIyJzE2LjUiTiAyMcKwMDknMTkuNiJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s',
              }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
            />
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.contactItem}>📧 Email: info@gamestore.com</Text>
        <Text style={styles.contactItem}>📞 Phone: +383 45 371 159</Text>
        <Text style={styles.contactItem}>📍 Address: Vllëzrit Gërvalla, Ferizaj, Kosovo</Text>
        <Text style={styles.contactItem}>🕒 Hours: Mon-Sat 9AM-8PM, Sun 10AM-6PM</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Thank you for choosing GameStore!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#007bff",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "#e3f2fd" },
  section: { margin: 20, padding: 20, backgroundColor: "#fff", borderRadius: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#333", marginBottom: 15 },
  description: { fontSize: 16, lineHeight: 24, color: "#555", marginBottom: 10 },
  mapContainer: { height: 200, borderRadius: 10, backgroundColor: "#e9ecef", justifyContent: "center", alignItems: "center", marginTop: 15 },
  map: { flex: 1 },
  mapTouchable: { width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden' },
  mapImage: { width: '100%', height: '100%' },
  mapOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.7)', padding: 10 },
  mapOverlayText: { color: '#fff', textAlign: 'center', fontSize: 14 },
  mapPlaceholder: { alignItems: "center" },
  mapText: { fontSize: 18, fontWeight: "bold", color: "#007bff", marginBottom: 10 },
  mapAddress: { fontSize: 16, color: "#555", textAlign: "center" },
  contactItem: { fontSize: 16, color: "#333", marginBottom: 8 },
  footer: { alignItems: "center", paddingVertical: 30, backgroundColor: "#343a40" },
  footerText: { fontSize: 18, fontWeight: "bold", color: "#fff" },
});
