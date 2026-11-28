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
  facebook: "https://www.facebook.com/p/Darboes-Restaurant-The-Gambia-100063887595475/",
  tripadvisor: "https://www.tripadvisor.com/Restaurant_Review-g297575-d2042738-Reviews-Darboe_s_Restaurant-Kololi_Serekunda_Banjul_Division.html",
  googleMapsReviews: "https://www.google.com/maps/search/?api=1&query=Darboe%27s+Bar+%26+Restaurant+Kololi",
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
  image: string;
  imageAlt: string;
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

// Representative food photography; these are illustrative stock images, not photos
// confirmed to have been taken at Darboe's. Replace with restaurant-owned photos when available.
const foodPhotos = {
  yassa: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  stew: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
  seafood: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
  steak: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  grill: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
  prawns: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=80",
  cocktail: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
  beer: "https://images.unsplash.com/photo-1513558161293-c2b7b2a5a642?auto=format&fit=crop&w=900&q=80",
};

export const menuItems: MenuItem[] = [
  { id: "chicken-yassa", name: "Boss Darboe's Chicken Yassa", description: "Char-grilled chicken with slow-cooked onion, lemon and mustard. A house favourite.", price: 650, category: "Gambian Signatures", image: foodPhotos.yassa, imageAlt: "Illustrative photo of a chicken dish", featured: true },
  { id: "beef-benachin", name: "Traditional Beef Benachin", description: "One-pot Gambian rice with tender beef, garden vegetables and fragrant spices.", price: 700, category: "Gambian Signatures", image: foodPhotos.rice, imageAlt: "Illustrative photo of a rice dish", featured: true },
  { id: "groundnut-domoda", name: "Creamy Groundnut Domoda", description: "A comforting peanut stew simmered with vegetables and served with rice.", price: 650, category: "Gambian Signatures", image: foodPhotos.stew, imageAlt: "Illustrative photo of a hearty stew" },
  { id: "king-prawn-yassa", name: "King Prawn Yassa", description: "Succulent king prawns in our bright, tangy onion and lemon Yassa sauce.", price: 850, category: "Fresh Seafood", image: foodPhotos.prawns, imageAlt: "Illustrative photo of prawns" },
  { id: "fillet-steak", name: "Sizzling Fillet Steak on Hot Iron Plate", description: "Prime fillet, seasoned and served sizzling straight from the grill.", price: 950, category: "Sizzling Iron Plates", image: foodPhotos.steak, imageAlt: "Illustrative photo of grilled steak", featured: true },
  { id: "mixed-grill", name: "Sizzling Mixed Grill Platter", description: "A generous selection of grilled favourites, served hot for sharing.", price: 1150, category: "Sizzling Iron Plates", image: foodPhotos.grill, imageAlt: "Illustrative photo of a mixed grill" },
  { id: "butterfish", name: "Whole Grilled Atlantic Butterfish", description: "Fresh whole butterfish, grilled with herbs and a squeeze of lemon.", price: 850, category: "Fresh Seafood", image: foodPhotos.fish, imageAlt: "Illustrative photo of grilled fish" },
  { id: "jumbo-prawns", name: "Garlic Butter Jumbo Prawns", description: "Jumbo prawns tossed in garlic butter with a hint of coastal spice.", price: 950, category: "Fresh Seafood", image: foodPhotos.seafood, imageAlt: "Illustrative photo of seafood" },
  { id: "sirloin", name: "Peppercorn Sirloin Steak", description: "Grilled sirloin finished with a rich, gently peppery sauce.", price: 900, category: "European Classics", image: foodPhotos.steak, imageAlt: "Illustrative photo of grilled steak" },
  { id: "sunset-cocktail", name: "Senegambia Sunset Cocktail", description: "A vibrant house cocktail inspired by warm evenings on the Strip.", price: 350, category: "Drinks & Cocktails", image: foodPhotos.cocktail, imageAlt: "Illustrative photo of a colourful cocktail" },
  { id: "julbrew", name: "Ice-Cold JulBrew", description: "A chilled local lager, perfect with a sizzling plate.", price: 180, category: "Drinks & Cocktails", image: foodPhotos.beer, imageAlt: "Illustrative photo of a cold drink" },
];
