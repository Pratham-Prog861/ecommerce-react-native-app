import { faker } from "@faker-js/faker";
import { Product, User, Review, Category, Order, CartItem } from "../types/products";

// ================= USER =================
export function createRandomUser(): User {
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    isVerified: Math.random() > 0.5,
    createdAt: faker.date.past().toISOString(),
  };
}

// ================= CATEGORY =================
export function createRandomCategory(): Category {
  return {
    id: faker.string.uuid(),
    name: faker.commerce.department(),
    slug: faker.helpers.slugify(faker.commerce.department()),
    image: faker.image.url(),
  };
}

// ================= REVIEW =================
export function createRandomReview(): Review {
  return {
    id: faker.string.uuid(),
    user: createRandomUser(),
    rating: faker.number.int({ min: 1, max: 5 }),
    title: faker.lorem.words(3),
    comment: faker.lorem.sentences(2),
    images: Math.random() > 0.5 ? [faker.image.url()] : [],
    createdAt: faker.date.recent().toISOString(),
  };
}

// ================= PRODUCT =================
export function createRandomProduct(): Product {
  const reviews = new Array(faker.number.int({ min: 1, max: 10 }))
    .fill(null)
    .map(() => createRandomReview());

  const ratings =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  return {
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    slug: faker.helpers.slugify(faker.commerce.productName()),

    description: faker.commerce.productDescription(),
    shortDescription: faker.commerce.productAdjective(),

    price: Number(faker.commerce.price({ min: 100, max: 5000 })),
    discountPrice:
      Math.random() > 0.5
        ? Number(faker.commerce.price({ min: 50, max: 3000 }))
        : undefined,
    currency: "INR",

    images: new Array(3).fill(null).map(() => faker.image.url()),
    thumbnail: faker.image.url(),

    category: createRandomCategory(),
    brand: faker.company.name(),

    stock: faker.number.int({ min: 0, max: 100 }),
    isAvailable: Math.random() > 0.2,

    ratings: Number(ratings.toFixed(1)),
    reviewsCount: reviews.length,

    reviews,

    tags: faker.helpers.arrayElements(
      ["new", "trending", "sale", "popular"],
      2
    ),

    specifications: {
      color: faker.color.human(),
      material: faker.commerce.productMaterial(),
      weight: `${faker.number.int({ min: 1, max: 5 })}kg`,
    },

    createdAt: faker.date.past().toISOString(),
    updatedAt: faker.date.recent().toISOString(),
  };
}

// ================= CART ITEM =================
export function createRandomCartItem(): CartItem {
  return {
    product: createRandomProduct(),
    quantity: faker.number.int({ min: 1, max: 5 }),
  };
}

// ================= ORDER =================
export function createRandomOrder(): Order {
  const items = new Array(faker.number.int({ min: 1, max: 5 }))
    .fill(null)
    .map(() => createRandomCartItem());

  const totalAmount = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return {
    id: faker.string.uuid(),
    user: createRandomUser(),

    items,

    totalAmount,

    paymentStatus: faker.helpers.arrayElement([
      "pending",
      "paid",
      "failed",
    ]),

    orderStatus: faker.helpers.arrayElement([
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ]),

    shippingAddress: faker.location.streetAddress(),

    createdAt: faker.date.recent().toISOString(),
  };
}

// ================= GENERATORS =================
export function generateProducts(): Product[] {
  return new Array(50).fill(null).map(() => createRandomProduct());
}

export function generateOrders(): Order[] {
  return new Array(20).fill(null).map(() => createRandomOrder());
}