// ✅ FIX për react-native-swiper (DUHET NË KRYE ABSOLUT)
if (typeof global.setImmediate === "undefined") {
  global.setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
}

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import DrawerNavigator from "./src/navigation/DrawerNavigator";
import { CartProvider } from "./src/store/CartContext";

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <DrawerNavigator  screenOptions={{ headerShown: false }}/>
      </NavigationContainer>
    </CartProvider>
  );
}
