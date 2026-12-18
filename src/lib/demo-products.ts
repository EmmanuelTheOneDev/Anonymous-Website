export type DemoProduct = {
  id: string;
  name: string;
  category: "Phone" | "Gadget";
  priceLabel: string;
  condition: string;
  description: string;
  image: string;
  imageBlur: string;
  gallery: string[];
  galleryBlur: string[];
};

// Catalogue preview for layout review. Replace with published stock from the admin dashboard.
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Tiny blurred placeholder (base64 encoded 10x10 JPEG ~50 bytes)
const blur = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=10&q=20`;

export const demoProducts: DemoProduct[] = [
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    category: "Phone",
    priceLabel: "₦850,000 · Negotiable",
    condition: "UK used",
    description: "128GB, Deep Purple. Battery health is strong, Face ID and cameras tested. Comes with a clean body and original display.",
    image: u("photo-1605236453806-6ff36851218e"),
    imageBlur: blur("photo-1605236453806-6ff36851218e"),
    gallery: [
      u("photo-1510557880182-3d4d3cba35a5"),
      u("photo-1592750475338-74b7b21085ab"),
      u("photo-1523206489230-c012c64b2b48"),
    ],
    galleryBlur: [
      blur("photo-1510557880182-3d4d3cba35a5"),
      blur("photo-1592750475338-74b7b21085ab"),
      blur("photo-1523206489230-c012c64b2b48"),
    ],
  },
  {
    id: "samsung-galaxy-s23",
    name: "Samsung Galaxy S23",
    category: "Phone",
    priceLabel: "₦520,000",
    condition: "Used",
    description: "256GB. Clean screen, no cracks, fully tested. Good everyday performance with a sharp camera.",
    image: u("photo-1610945265064-0e34e5519bbf"),
    imageBlur: blur("photo-1610945265064-0e34e5519bbf"),
    gallery: [
      u("photo-1617975407171-bbba3c2413fa"),
      u("photo-1598327105666-5b89351aff97"),
      u("photo-1512941937669-90a1b58e7e9c"),
    ],
    galleryBlur: [
      blur("photo-1617975407171-bbba3c2413fa"),
      blur("photo-1598327105666-5b89351aff97"),
      blur("photo-1512941937669-90a1b58e7e9c"),
    ],
  },
  {
    id: "macbook-pro-14",
    name: 'MacBook Pro 14"',
    category: "Gadget",
    priceLabel: "Price on request",
    condition: "UK used",
    description: "M-series Pro model, sharp display, and solid battery life. Ideal for work, design, and everyday use. Ask for exact specs and storage.",
    image: u("photo-1517336714731-489689fd1ca8"),
    imageBlur: blur("photo-1517336714731-489689fd1ca8"),
    gallery: [
      u("photo-1611186871348-b1ce696e52c9"),
      u("photo-1496181133206-80ce9b88a853"),
    ],
    galleryBlur: [
      blur("photo-1611186871348-b1ce696e52c9"),
      blur("photo-1496181133206-80ce9b88a853"),
    ],
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    category: "Gadget",
    priceLabel: "₦180,000",
    condition: "New",
    description: "Brand new, sealed. Fitness tracking, notifications, and all-day battery. Compatible with most smartphones.",
    image: u("photo-1708247804802-6851ddd47234"),
    imageBlur: blur("photo-1708247804802-6851ddd47234"),
    gallery: [
      u("photo-1508685096489-7aacd43bd3b1"),
      u("photo-1546868871-7041f2a55e12"),
      u("photo-1696688713460-de12ac76ebc6"),
    ],
    galleryBlur: [
      blur("photo-1508685096489-7aacd43bd3b1"),
      blur("photo-1546868871-7041f2a55e12"),
      blur("photo-1696688713460-de12ac76ebc6"),
    ],
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    category: "Gadget",
    priceLabel: "₦95,000",
    condition: "New",
    description: "New wireless headphones with clear sound and comfortable fit. Great for calls, music, and travel.",
    image: u("photo-1567923081198-feb88787bcd2"),
    imageBlur: blur("photo-1567923081198-feb88787bcd2"),
    gallery: [
      u("photo-1498049794561-7780e7231661"),
      u("photo-1793723786467-52c0103c8268"),
    ],
    galleryBlur: [
      blur("photo-1498049794561-7780e7231661"),
      blur("photo-1793723786467-52c0103c8268"),
    ],
  },
  {
    id: "mirrorless-camera",
    name: "Mirrorless Camera",
    category: "Gadget",
    priceLabel: "₦640,000 · Negotiable",
    condition: "Used",
    description: "Clean body, lens and sensor checked. Good for content creation and photography. Comes ready for inspection.",
    image: u("photo-1788799172507-b73de152ebd0"),
    imageBlur: blur("photo-1788799172507-b73de152ebd0"),
    gallery: [
      u("photo-1526170375885-4d8ecf77b99f"),
      u("photo-1641750177581-839eab7f602b"),
    ],
    galleryBlur: [
      blur("photo-1526170375885-4d8ecf77b99f"),
      blur("photo-1641750177581-839eab7f602b"),
    ],
  },
];
