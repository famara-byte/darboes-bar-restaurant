export const restaurantData = {
  name: "Darboe's Bar & Restaurant",
  address: "Senegambia Strip, Kololi, Serrekunda, The Gambia",
  phone: "+220 781 6814",
  phoneHref: "tel:+2207816814",
  whatsapp: "https://wa.me/2207816814",
  email: "mrdarboe@darboesrestaurant.com",
  hours: "Daily 08:00 AM – 02:00 AM",
  ranking: "#4 of 106 Restaurants in Kololi",
  rating: "4.5",
  reviewCount: "950+",
  coordinates: { latitude: 13.4426, longitude: -16.7231 },
  resorts: [
    { name: "Kololi Beach Resort", distance: "3 min walk" },
    { name: "Palm Beach Resort", distance: "4 min walk" },
    { name: "Sunset Beach Hotel", distance: "5 min walk" },
    { name: "TUI Blue Tamala", distance: "7 min taxi" },
  ],
} as const;

export type MenuCategory =
  | "Gambian Signatures"
  | "Sizzling Iron Plates"
  | "Fresh Seafood"
  | "European Classics"
  | "Drinks & Cocktails";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  featured?: boolean;
};

export const menuCategories = [
  "All",
  "Gambian Signatures",
  "Sizzling Iron Plates",
  "Fresh Seafood",
  "European Classics",
  "Drinks & Cocktails",
] as const;

export const menuItems: MenuItem[] = [
  { id: "chicken-yassa", name: "Boss Darboe's Chicken Yassa", description: "Char-grilled chicken with slow-cooked onion, lemon and mustard. A house favourite.", price: 650, category: "Gambian Signatures", featured: true },
  { id: "beef-benachin", name: "Traditional Beef Benachin", description: "One-pot Gambian rice with tender beef, garden vegetables and fragrant spices.", price: 700, category: "Gambian Signatures", featured: true },
  { id: "groundnut-domoda", name: "Creamy Groundnut Domoda", description: "A comforting peanut stew simmered with vegetables and served with rice.", price: 650, category: "Gambian Signatures" },
  { id: "king-prawn-yassa", name: "King Prawn Yassa", description: "Succulent king prawns in our bright, tangy onion and lemon Yassa sauce.", price: 850, category: "Fresh Seafood" },
  { id: "fillet-steak", name: "Sizzling Fillet Steak on Hot Iron Plate", description: "Prime fillet, seasoned and served sizzling straight from the grill.", price: 950, category: "Sizzling Iron Plates", featured: true },
  { id: "mixed-grill", name: "Sizzling Mixed Grill Platter", description: "A generous selection of grilled favourites, served hot for sharing.", price: 1150, category: "Sizzling Iron Plates" },
  { id: "butterfish", name: "Whole Grilled Atlantic Butterfish", description: "Fresh whole butterfish, grilled with herbs and a squeeze of lemon.", price: 850, category: "Fresh Seafood" },
  { id: "jumbo-prawns", name: "Garlic Butter Jumbo Prawns", description: "Jumbo prawns tossed in garlic butter with a hint of coastal spice.", price: 950, category: "Fresh Seafood" },
  { id: "sirloin", name: "Peppercorn Sirloin Steak", description: "Grilled sirloin finished with a rich, gently peppery sauce.", price: 900, category: "European Classics" },
  { id: "sunset-cocktail", name: "Senegambia Sunset Cocktail", description: "A vibrant house cocktail inspired by warm evenings on the Strip.", price: 350, category: "Drinks & Cocktails" },
  { id: "julbrew", name: "Ice-Cold JulBrew", description: "A chilled local lager, perfect with a sizzling plate.", price: 180, category: "Drinks & Cocktails" },
];
