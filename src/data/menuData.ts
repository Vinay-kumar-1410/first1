import type { MenuItem } from "@/contexts/CartContext";

export const categories = [
  { id: "coffee", label: "Coffee", icon: "☕" },
  { id: "snacks", label: "Snacks", icon: "🥐" },
  { id: "cakes", label: "Cakes", icon: "🎂" },
  { id: "juices", label: "Fresh Juices", icon: "🍊" },
  { id: "softdrinks", label: "Soft Drinks", icon: "🥤" },
  { id: "water", label: "Water", icon: "💧" },
];

export const menuItems: MenuItem[] = [
  // Coffee
  { id: "espresso", name: "Espresso", price: 149, category: "coffee", description: "Rich, bold single shot" },
  { id: "latte", name: "Café Latte", price: 199, category: "coffee", description: "Smooth, creamy milk coffee" },
  { id: "cappuccino", name: "Cappuccino", price: 179, category: "coffee", description: "Classic foam-topped delight" },
  { id: "coldbrew", name: "Cold Brew", price: 199, category: "coffee", description: "Slow-steeped, served cold" },
  { id: "americano", name: "Americano", price: 159, category: "coffee", description: "Espresso with hot water" },
  { id: "mocha", name: "Mocha", price: 219, category: "coffee", description: "Chocolate meets espresso" },
  { id: "flatwhite", name: "Flat White", price: 189, category: "coffee", description: "Velvety microfoam espresso" },
  { id: "macchiato", name: "Caramel Macchiato", price: 229, category: "coffee", description: "Caramel-drizzled perfection" },

  // Snacks
  { id: "sandwich", name: "Club Sandwich", price: 179, category: "snacks", description: "Triple-decker classic" },
  { id: "burger", name: "Café Burger", price: 199, category: "snacks", description: "Juicy grilled patty" },
  { id: "fries", name: "French Fries", price: 99, category: "snacks", description: "Crispy golden fries" },
  { id: "pastries", name: "Assorted Pastries", price: 129, category: "snacks", description: "Freshly baked selection" },
  { id: "samosa", name: "Samosa (2 pcs)", price: 49, category: "snacks", description: "Spiced potato filling" },
  { id: "croissant", name: "Butter Croissant", price: 129, category: "snacks", description: "Flaky, golden French pastry" },
  { id: "panini", name: "Grilled Panini", price: 199, category: "snacks", description: "Pressed & toasted" },

  // Cakes
  { id: "choccake", name: "Chocolate Cake", price: 299, category: "cakes", description: "Decadent dark chocolate" },
  { id: "blackforest", name: "Black Forest", price: 329, category: "cakes", description: "Cherry & cream classic" },
  { id: "redvelvet", name: "Red Velvet", price: 349, category: "cakes", description: "Cream cheese frosted" },
  { id: "customcake", name: "Custom Cake", price: 499, category: "cakes", description: "Made to your order" },
  { id: "cheesecake", name: "New York Cheesecake", price: 279, category: "cakes", description: "Rich & creamy classic" },
  { id: "tiramisu", name: "Tiramisu", price: 329, category: "cakes", description: "Coffee-soaked Italian dream" },

  // Fresh Fruit Juices
  { id: "orange", name: "Orange Juice", price: 149, category: "juices", description: "Freshly squeezed" },
  { id: "mango", name: "Mango Shake", price: 159, category: "juices", description: "Thick & creamy" },
  { id: "apple", name: "Apple Juice", price: 149, category: "juices", description: "Crisp & refreshing" },
  { id: "pineapple", name: "Pineapple Juice", price: 139, category: "juices", description: "Tropical sweetness" },
  { id: "watermelon", name: "Watermelon Juice", price: 129, category: "juices", description: "Cool & refreshing" },
  { id: "papaya", name: "Papaya Juice", price: 129, category: "juices", description: "Smooth & nutritious" },
  { id: "banana", name: "Banana Shake", price: 139, category: "juices", description: "Creamy & filling" },
  { id: "grape", name: "Grape Juice", price: 149, category: "juices", description: "Sweet & tangy" },
  { id: "pomegranate", name: "Pomegranate Juice", price: 169, category: "juices", description: "Antioxidant rich" },
  { id: "guava", name: "Guava Juice", price: 129, category: "juices", description: "Desi favourite" },
  { id: "strawberry", name: "Strawberry Shake", price: 159, category: "juices", description: "Berry bliss" },
  { id: "kiwi", name: "Kiwi Juice", price: 169, category: "juices", description: "Exotic & tangy" },
  { id: "lemon", name: "Fresh Lemonade", price: 99, category: "juices", description: "Classic nimbu paani" },
  { id: "mixedfruit", name: "Mixed Fruit Juice", price: 169, category: "juices", description: "Seasonal blend" },
  { id: "seasonal", name: "Seasonal Special", price: 179, category: "juices", description: "Chef's daily pick" },

  // Soft Drinks
  { id: "coke", name: "Coca-Cola", price: 49, category: "softdrinks", description: "Classic 300ml" },
  { id: "pepsi", name: "Pepsi", price: 49, category: "softdrinks", description: "Classic 300ml" },
  { id: "sprite", name: "Sprite", price: 49, category: "softdrinks", description: "Lemon-lime 300ml" },
  { id: "fanta", name: "Fanta", price: 49, category: "softdrinks", description: "Orange 300ml" },
  { id: "thumbsup", name: "Thums Up", price: 49, category: "softdrinks", description: "Strong cola 300ml" },

  // Water
  { id: "coldwater", name: "Cold Water Bottle", price: 20, category: "water", description: "Chilled 500ml" },
  { id: "normalwater", name: "Normal Water Bottle", price: 20, category: "water", description: "Room temp 500ml" },
  { id: "water1l", name: "Water 1 Litre", price: 40, category: "water", description: "Packaged drinking water" },
  { id: "sparkling", name: "Sparkling Water", price: 99, category: "water", description: "Perrier 330ml" },
];
