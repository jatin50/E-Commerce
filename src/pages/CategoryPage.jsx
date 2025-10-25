import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const mockProducts = {
  trousers: [
    { id: 1, name: "Classic Fit Trousers", price: 1299, rating: 4.5, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop" },
    { id: 2, name: "Slim Fit Chinos", price: 999, rating: 4.3, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop" },
    { id: 3, name: "Cargo Pants", price: 1499, rating: 4.7, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop" },
    { id: 4, name: "Formal Trousers", price: 1799, rating: 4.6, image: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400&h=500&fit=crop" },
  ],
  jeans: [
    { id: 5, name: "Slim Fit Jeans", price: 1599, rating: 4.8, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop" },
    { id: 6, name: "Distressed Denim", price: 1899, rating: 4.4, image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&h=500&fit=crop" },
    { id: 7, name: "Black Jeans", price: 1699, rating: 4.6, image: "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=400&h=500&fit=crop" },
    { id: 8, name: "Relaxed Fit", price: 1399, rating: 4.5, image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=400&h=500&fit=crop" },
  ],
  shirts: [
    { id: 9, name: "Oxford Shirt", price: 899, rating: 4.5, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop" },
    { id: 10, name: "Casual Linen", price: 1199, rating: 4.7, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop" },
    { id: 11, name: "Formal White", price: 799, rating: 4.4, image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&h=500&fit=crop" },
    { id: 12, name: "Printed Shirt", price: 1099, rating: 4.6, image: "https://images.unsplash.com/photo-1593030668693-c29b45e783e9?w=400&h=500&fit=crop" },
  ],
  jackets: [
    { id: 13, name: "Bomber Jacket", price: 2499, rating: 4.8, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop" },
    { id: 14, name: "Denim Jacket", price: 1999, rating: 4.6, image: "https://images.unsplash.com/photo-1543076659-9380cdf10613?w=400&h=500&fit=crop" },
    { id: 15, name: "Leather Jacket", price: 3999, rating: 4.9, image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&h=500&fit=crop" },
    { id: 16, name: "Windbreaker", price: 1799, rating: 4.5, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop" },
  ],
};

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const products = mockProducts[category] || [];

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen gradient-dark pb-24 animate-fade-in">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            <h1 className="text-2xl font-bold capitalize">{category}</h1>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={() => navigate("/cart")}
                className="relative p-2 hover:bg-secondary rounded-lg transition-all"
              >
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full text-xs flex items-center justify-center text-primary-foreground font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="gradient-card rounded-2xl overflow-hidden border border-border hover-glow transition-all">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-white">{product.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary">₹{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Summary Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border py-4 px-4 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Items</p>
            <p className="text-xl font-bold">{totalItems}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Cost</p>
            <p className="text-xl font-bold text-primary">₹{totalCost.toFixed(2)}</p>
          </div>
          <button
            onClick={() => navigate("/cart")}
            className="gradient-primary px-8 py-3 rounded-xl font-semibold text-primary-foreground hover-glow transition-all"
          >
            View Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;