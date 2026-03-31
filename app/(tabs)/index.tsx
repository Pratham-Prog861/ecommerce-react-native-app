import { Stack } from "expo-router";
import { useContext, useState } from "react";
import { StyleSheet, View } from "react-native";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import { StoreContext } from "@/context/ecommerce-context";

export default function TabOneScreen() {
  const { products } = useContext(StoreContext);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "LuxeStore" }} />
      <View style={styles.searchContainer}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>
      <ProductGrid products={filteredProducts} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchContainer: {
    paddingHorizontal: 4,
  },
});
