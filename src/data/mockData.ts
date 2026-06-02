import { Club } from "../types";

export const mockClubs: Club[] = [
  {
    id: "1",
    name: "Cyber Arena Nukus",
    description: "Nukus shahridagi eng zamonaviy va qulay game club. Yuqori tezlikdagi internet, eng kuchli kompyuterlar va qulay o'rindiqlar.",
    location: "A. Dosnazarov ko'chasi, 15-uy",
    coordinates: { lat: 42.4602, lng: 59.6171 },
    phone: "+998 90 123 45 67",
    email: "info@cyberarena.uz",
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1000"
    ],
    rating: 4.8,
    totalReviews: 124,
    features: ["VIP xonalar", "24/7", "PS5", "Oziq-ovqat"],
    equipment: [
      { id: "e1", type: "computer", name: "PC 1 (Standard)", specs: "RTX 3060, i5-11400, 16GB RAM", status: "available", pricePerHourUZS: 15000 },
      { id: "e2", type: "computer", name: "PC 2 (VIP)", specs: "RTX 4070, i7-13700, 32GB RAM", status: "available", pricePerHourUZS: 25000 },
      { id: "e3", type: "playstation", name: "PS5 Lounge 1", status: "occupied", pricePerHourUZS: 40000 },
    ]
  },
  {
    id: "2",
    name: "Nexus Gaming Lounge",
    description: "Do'stlaringiz bilan vaqtni chog' o'tkazish uchun eng yaxshi joy. PS5 va kompyuterlar sizning xizmatingizda.",
    location: "Qoraqalpog'iston ko'chasi, 42-uy",
    coordinates: { lat: 42.4635, lng: 59.6083 },
    phone: "+998 91 987 65 43",
    email: "nexus@game.uz",
    images: [
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=1000"
    ],
    rating: 4.5,
    totalReviews: 89,
    features: ["PS5", "VR", "Kafeteriya"],
    equipment: [
      { id: "e4", type: "computer", name: "PC 1", specs: "RTX 3060", status: "available", pricePerHourUZS: 12000 },
      { id: "e5", type: "playstation", name: "PS5 VIP", status: "available", pricePerHourUZS: 35000 },
    ]
  },
  {
    id: "3",
    name: "ProGamers Haven",
    description: "Professional geymerlar uchun maxsus. Turnirlar o'tkaziladigan asosiy markaz.",
    location: "Tinchlik ko'chasi, 8-uy",
    coordinates: { lat: 42.4550, lng: 59.6200 },
    phone: "+998 88 111 22 33",
    email: "haven@pro.uz",
    images: [
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&q=80&w=1000"
    ],
    rating: 4.9,
    totalReviews: 210,
    features: ["Turnir maydoni", "Streaming xonasi", "24/7"],
    equipment: [
      { id: "e6", type: "computer", name: "Pro PC 1", specs: "RTX 4090, i9-14900K, 64GB RAM", status: "available", pricePerHourUZS: 35000 },
    ]
  }
];
