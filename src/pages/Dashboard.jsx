import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, TrendingUp } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const categories = [
  {
    id: 1,
    name: "Trousers",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop",
    productCount: 24,
  },
  {
    id: 2,
    name: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=600&fit=crop",
    productCount: 32,
  },
  {
    id: 3,
    name: "Shirts",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop",
    productCount: 45,
  },
  {
    id: 4,
    name: "Jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    productCount: 18,
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/");
  };

  return (
    <div className="min-h-screen gradient-dark animate-fade-in">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center hover-glow">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">
                JMW
              </h1>
            </div>

            <div className="flex items-center gap-4">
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
              <button className="p-2 hover:bg-secondary rounded-lg transition-all">
                <User className="w-6 h-6" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-destructive hover:text-destructive-foreground rounded-lg transition-all"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 animate-slide-up">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">
            Elevate Your{" "}
            <span className="gradient-text">
              Style
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the latest trends in men's fashion. Premium quality, unbeatable style.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              onClick={() => navigate(`/category/${category.name.toLowerCase()}`)}
              className="group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-2xl  gradient-card border border-border hover-glow">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0  from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {category.name}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {category.productCount} Products
                  </p>
                </div>
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
                  NEW
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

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
            className="gradient-primary px-8 py-3 rounded-xl font-semibold text-primary-foreground hover-glow transition-all transform hover:scale-105"
          >
            View Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;