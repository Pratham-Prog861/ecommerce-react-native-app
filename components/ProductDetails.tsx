import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useContext } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StoreContext } from "../context/ecommerce-context";
import { Product } from "../types/products";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { cart, addToCart, decrementFromCart } = useContext(StoreContext);
  const router = useRouter();

  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = () => addToCart(product);
  const handleRemove = () => decrementFromCart(product.id);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        <View style={[styles.imageWrapper, { height: width * 1.2 }]}>
          <Image
            source={{ uri: product.thumbnail }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />
          <Pressable
            style={[styles.backButton, { top: Math.max(insets.top, 16) }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </Pressable>
          <Pressable
            style={[styles.favButton, { top: Math.max(insets.top, 16) }]}
          >
            <Ionicons name="heart-outline" size={24} color="#111827" />
          </Pressable>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <Text style={styles.brand}>
                {product.brand || product.category.name}
              </Text>
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={styles.ratingText}>{product.ratings}</Text>
                <Text style={styles.reviewCount}>
                  ({product.reviewsCount} reviews)
                </Text>
              </View>
            </View>
            <Text style={styles.title} selectable>
              {product.name}
            </Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>
                {product.discountPrice
                  ? `₹${product.discountPrice}`
                  : `₹${product.price}`}
              </Text>
              {product.discountPrice && (
                <View style={styles.discountTag}>
                  <Text style={styles.discountTagText}>
                    {Math.round(
                      ((product.price - product.discountPrice) /
                        product.price) *
                        100,
                    )}
                    % OFF
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {product.specifications && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Specifications</Text>
              <View style={styles.specBox}>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <View key={key} style={styles.specRow}>
                    <Text style={styles.specKey}>{key}</Text>
                    <Text style={styles.specValue}>{value as string}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Add to Cart */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>
            {quantity === 0 ? "Price" : "Total"}
          </Text>
          <Text style={styles.totalValue}>
            ₹{product.discountPrice || product.price}
          </Text>
          {quantity > 1 && (
            <Text style={styles.quantityTotal}>
              ₹{(product.discountPrice || product.price) * quantity} × {quantity}
            </Text>
          )}
        </View>
        {quantity === 0 ? (
          <Pressable style={styles.addButton} onPress={handleAdd}>
            <Ionicons
              name="bag-add-outline"
              size={22}
              color="#fff"
            />
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </Pressable>
        ) : (
          <View style={styles.quantityControl}>
            <Pressable style={styles.quantityButton} onPress={handleRemove}>
              <Ionicons
                name={quantity === 1 ? "trash-outline" : "remove"}
                size={18}
                color={quantity === 1 ? "#EF4444" : "#111827"}
              />
            </Pressable>
            <Text style={styles.quantityDisplay}>{quantity}</Text>
            <Pressable style={styles.quantityButton} onPress={handleAdd}>
              <Ionicons name="add" size={18} color="#111827" />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  imageWrapper: {
    width: "100%",
    backgroundColor: "#F3F4F6",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  favButton: {
    position: "absolute",
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.9)",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  content: {
    padding: 20,
    marginTop: -24,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderCurve: "continuous",
  },
  header: {
    marginBottom: 24,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  brand: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  reviewCount: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
    lineHeight: 32,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
  },
  discountTag: {
    backgroundColor: "#DEF7EC",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderCurve: "continuous",
  },
  discountTagText: {
    color: "#03543F",
    fontWeight: "700",
    fontSize: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4B5563",
  },
  specBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    borderCurve: "continuous",
    padding: 16,
    gap: 12,
  },
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 8,
  },
  specKey: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
    textTransform: "capitalize",
  },
  specValue: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "600",
    flex: 1,
    textAlign: "right",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
  },
  totalBox: {
    flex: 0.45,
  },
  totalLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  totalValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
  },
  quantityTotal: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },
  addButton: {
    flex: 0.5,
    backgroundColor: "#0F172A",
    height: 52,
    borderRadius: 14,
    borderCurve: "continuous",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.25)",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  quantityControl: {
    flex: 0.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F3F4F6",
    height: 52,
    borderRadius: 14,
    borderCurve: "continuous",
    paddingHorizontal: 12,
  },
  quantityButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  },
  quantityDisplay: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    minWidth: 30,
    textAlign: "center",
  },
});
