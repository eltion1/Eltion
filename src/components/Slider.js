import React from "react";
import { View, Image, FlatList, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function Slider({ images = [] }) {
  return (
    <View style={{ height: 180 }}>
      <FlatList
        data={images}
        keyExtractor={(i, idx) => String(idx)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={{ width, height: 180, resizeMode: "cover" }} />
        )}
      />
    </View>
  );
}
