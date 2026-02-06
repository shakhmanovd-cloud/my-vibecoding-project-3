
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CartSection from './components/CartSection';
import MenuSection from './components/MenuSection';
import SummarySection from './components/SummarySection';
import Footer from './components/Footer';

export interface Dish {
  id: number;
  name: string;
  description: string;
  badge: string | null;
  price: number;
  image: string;
  category: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface CartItem extends Dish {
  quantity: number;
}

const App: React.FC = () => {
  const [view, setView] = useState<'menu' | 'cart'>('menu');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const availableDishes: Dish[] = [
    {
      id: 1,
      name: "Steamed Turkey Meatballs",
      description: "with Pumpkin Puree & Mild Herbs",
      badge: "Best Seller",
      price: 14.50,
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=400",
      category: "Main",
      calories: 320, protein: 28, fat: 8, carbs: 12
    },
    {
      id: 2,
      name: "Baked Cod Fillet",
      description: "with Vegetable Soufflé",
      badge: "Low Fat",
      price: 16.00,
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400",
      category: "Main",
      calories: 280, protein: 32, fat: 4, carbs: 8
    },
    {
      id: 3,
      name: "Oatmeal Jelly",
      description: "Digestive aid, sweetened with honey",
      badge: "Healthy Choice",
      price: 8.50,
      image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=400",
      category: "Dessert",
      calories: 180, protein: 4, fat: 2, carbs: 35
    },
    {
      id: 4,
      name: "Creamy Carrot Soup",
      description: "Puréed carrots with a hint of ginger",
      badge: "Warm & Light",
      price: 11.00,
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400",
      category: "Soup",
      calories: 150, protein: 2, fat: 3, carbs: 22
    },
    {
      id: 5,
      name: "Cottage Cheese Pancakes",
      description: "Baked, served with non-acidic berry jam",
      badge: "High Protein",
      price: 12.50,
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=400",
      category: "Breakfast",
      calories: 340, protein: 25, fat: 10, carbs: 30
    },
    {
      id: 6,
      name: "Stuffed Zucchini",
      description: "Filled with rice and lean minced veal",
      badge: null,
      price: 15.00,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400",
      category: "Main",
      calories: 290, protein: 22, fat: 9, carbs: 18
    }
  ];

  const handleNavigate = (newView: 'menu' | 'cart') => {
    setIsAnimating(true);
    setTimeout(() => {
      setView(newView);
      window.scrollTo(0, 0);
      setIsAnimating(false);
    }, 200);
  };

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = cart.length > 0 ? 4.50 : 0;
  const total = subtotal + deliveryFee;

  // Calculate totals for nutrition
  const totalKcal = cart.reduce((sum, item) => sum + (item.calories * item.quantity), 0);
  const totalFat = cart.reduce((sum, item) => sum + (item.fat * item.quantity), 0);
  const totalProtein = cart.reduce((sum, item) => sum + (item.protein * item.quantity), 0);
  const totalCarbs = cart.reduce((sum, item) => sum + (item.carbs * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col text-[#513415]">
      <Header cartCount={cartCount} onNavigate={handleNavigate} currentView={view} />
      
      <main className={`flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full transition-opacity duration-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        {view === 'menu' ? (
          <MenuSection dishes={availableDishes} onAddToCart={addToCart} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <CartSection 
                items={cart} 
                onUpdateQuantity={updateQuantity} 
                onRemove={removeItem} 
                onBackToMenu={() => handleNavigate('menu')}
              />
            </div>
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <SummarySection 
                subtotal={subtotal} 
                deliveryFee={deliveryFee} 
                total={total}
                nutrition={{
                  kcal: totalKcal,
                  fat: totalFat,
                  protein: totalProtein,
                  carbs: totalCarbs
                }}
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
