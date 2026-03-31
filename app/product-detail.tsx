import { Stack, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import ProductDetails from "../components/ProductDetails";
import { StoreContext } from "../context/ecommerce-context";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { products } = useContext(StoreContext);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Stack.Screen
          options={{ title: "Not Found", headerTransparent: true }}
        />
        <Text style={styles.errorText}>Product not found.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ProductDetails product={product} />
    </>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  errorText: {
    fontSize: 18,
    color: "#111827",
  },
});
