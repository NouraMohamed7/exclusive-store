// Sample catalogue used while the team API is offline (see src/config.js).
// Nothing here is real stock or a real price - it exists so the pages render.

const images = import.meta.glob("../assets/demo/*.svg", {
  eager: true,
  import: "default",
});

const img = (id) => images[`../assets/demo/${id}.svg`];

export const demoCategories = [
  { _id: "phones", title: "Phones" },
  { _id: "computers", title: "Computers" },
  { _id: "watches", title: "Smart Watches" },
  { _id: "cameras", title: "Cameras" },
  { _id: "headphones", title: "Headphones" },
  { _id: "gaming", title: "Gaming" },
];

const make = (id, name, price, stock, category, discountPercentage, rate, description) => ({
  _id: id,
  name,
  price,
  stock,
  category,
  discountPercentage,
  rate,
  description,
  images: [img(id)],
});

export const demoProducts = [
  make("phone-1", "Aurora X5 Smartphone", 899, 12, "phones", 15, 4.6,
    "6.5-inch OLED phone with a 50 MP main camera and 128 GB of storage. Sample product for the demo catalogue."),
  make("phone-2", "Nova Lite 4G Phone", 349, 25, "phones", 10, 4.2,
    "Everyday 4G phone with a 5,000 mAh battery and 64 GB of storage. Sample product for the demo catalogue."),
  make("phone-3", "Pixel Edge Pro Phone", 1249, 8, "phones", 20, 4.8,
    "Flagship phone with a periscope zoom lens and 256 GB of storage. Sample product for the demo catalogue."),
  make("computer-1", "Nimbus 14 Ultrabook", 1099, 10, "computers", 12, 4.5,
    "1.2 kg aluminium laptop, 14-inch screen, 16 GB RAM, 512 GB SSD. Sample product for the demo catalogue."),
  make("computer-2", "Vertex Gaming Laptop", 1599, 6, "computers", 18, 4.7,
    "15-inch gaming laptop with a dedicated GPU and 165 Hz display. Sample product for the demo catalogue."),
  make("computer-3", "Studio 27 Monitor", 379, 20, "computers", 8, 4.4,
    "27-inch 1440p monitor with a height-adjustable stand. Sample product for the demo catalogue."),
  make("watch-1", "Pulse S2 Smartwatch", 249, 30, "watches", 20, 4.3,
    "GPS smartwatch with heart-rate tracking and a 7-day battery. Sample product for the demo catalogue."),
  make("watch-2", "Pulse Fit Band", 89, 40, "watches", 15, 4.0,
    "Light fitness band with sleep tracking and a 14-day battery. Sample product for the demo catalogue."),
  make("camera-1", "Lumen M50 Camera", 749, 9, "cameras", 10, 4.6,
    "Mirrorless camera body with a 24 MP sensor and 4K video. Sample product for the demo catalogue."),
  make("camera-2", "ActionCam Go", 199, 22, "cameras", 25, 4.1,
    "Waterproof action camera with electronic stabilisation. Sample product for the demo catalogue."),
  make("headphone-1", "EchoBuds Pro", 149, 35, "headphones", 30, 4.5,
    "Wireless earbuds with active noise cancelling and a charging case. Sample product for the demo catalogue."),
  make("headphone-2", "Studio Over-Ear Headphones", 219, 18, "headphones", 12, 4.6,
    "Closed-back over-ear headphones for mixing and long listening. Sample product for the demo catalogue."),
  make("headphone-3", "BoomBox Mini Speaker", 99, 26, "headphones", 20, 4.2,
    "Pocket Bluetooth speaker, water resistant, 12-hour play time. Sample product for the demo catalogue."),
  make("gaming-1", "Gamepad Elite Controller", 79, 40, "gaming", 10, 4.4,
    "Wireless controller with back paddles and adjustable triggers. Sample product for the demo catalogue."),
  make("gaming-2", "Mechanical Keyboard K7", 129, 25, "gaming", 15, 4.5,
    "Tenkeyless mechanical keyboard with hot-swap switches. Sample product for the demo catalogue."),
  make("gaming-3", "Gaming Mouse V3", 59, 33, "gaming", 12, 4.3,
    "Lightweight 8,000 DPI mouse with six programmable buttons. Sample product for the demo catalogue."),
];

// Shown in the demo admin panel only.
export const demoUsers = [
  { _id: "u-1", name: "Demo Shopper", email: "shopper@exclusive.demo", role: "USER", gender: "female", address: "Sample address" },
  { _id: "u-2", name: "Demo Admin", email: "admin@exclusive.demo", role: "ADMIN", gender: "female", address: "Sample address" },
  { _id: "u-3", name: "Sample Customer", email: "customer@example.com", role: "USER", gender: "male", address: "Sample address" },
];

export const demoMessages = [
  { _id: "m-1", userName: "Sample Customer", email: "customer@example.com", phone: "000 000 0000", message: "Sample contact message shown in the demo admin panel." },
];

export const getDemoProductById = (id) => demoProducts.find((p) => p._id === id);

export const getDemoProductsByCategory = (categoryId) =>
  demoProducts.filter((p) => p.category === categoryId);
