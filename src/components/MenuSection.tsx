import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { categories, menuItems } from "@/data/menuData";

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("coffee");
  const { addItem, items } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  const handleAdd = (item: typeof menuItems[0]) => {
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 800);
  };

  const getItemQty = (id: string) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">
            Our <span className="text-primary italic">Menu</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-md mx-auto">
            Handcrafted drinks and freshly prepared food, made with love.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const qty = getItemQty(item.id);
              const justAdded = addedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-body mt-0.5">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-body font-bold text-primary text-lg ml-3 whitespace-nowrap">
                      ₹{item.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    {qty > 0 && (
                      <span className="text-xs font-body text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                        {qty} in cart
                      </span>
                    )}
                    <button
                      onClick={() => handleAdd(item)}
                      className={`ml-auto flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-body font-semibold transition-all ${
                        justAdded
                          ? "bg-green-600/20 text-green-400"
                          : "bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-4 w-4" /> Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" /> Add
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
