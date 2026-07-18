import React, { useState, useEffect, useRef } from 'react';
import { 
  Coffee, 
  ShoppingBag, 
  Sparkles, 
  Trash2, 
  Plus, 
  Minus, 
  X, 
  ChevronRight, 
  Star, 
  MapPin, 
  Clock, 
  Phone, 
  ShieldCheck, 
  User, 
  Lock, 
  Mail, 
  Sun, 
  Moon, 
  Send, 
  CheckCircle, 
  Truck, 
  Compass, 
  Heart,
  ChevronLeft
} from 'lucide-react';

// Premium Curated Coffee & Pastry Products
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'espresso' | 'brewed' | 'cold' | 'pastries';
  image: string;
  rating: number;
  reviewsCount: number;
  tags: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Lavender Gold Latte",
    price: 8.50,
    description: "House espresso infused with organic French lavender, sweetened with raw wild honey, and finished with organic 24k edible gold flakes.",
    category: "espresso",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 142,
    tags: ["Signature", "Gold Leaf"]
  },
  {
    id: 2,
    name: "Espresso Romano Elegante",
    price: 6.50,
    description: "A double shot of our signature single-origin Ethiopian espresso, served with a caramelized lemon twist to unveil citrusy, floral undertones.",
    category: "espresso",
    image: "https://images.unsplash.com/photo-151097252790b-af4f902673a1?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 89,
    tags: ["Classic Twist"]
  },
  {
    id: 3,
    name: "Madagascar Bourbon Affogato",
    price: 9.50,
    description: "A scoop of slow-churned Madagascar vanilla bean gelato, drowned in an intense shot of ristretto espresso, dusted with 100% dark cocoa.",
    category: "espresso",
    image: "https://images.unsplash.com/photo-1594911774802-8822a707cff1?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    reviewsCount: 204,
    tags: ["Award Winner", "Dessert"]
  },
  {
    id: 4,
    name: "Kyoto Slow Drip Cold Brew",
    price: 7.50,
    description: "Artisanal single-origin coffee slow-steeped drop-by-drop for 16 hours over pure ice, delivering a smooth, low-acid nectar with heavy chocolate notes.",
    category: "cold",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    reviewsCount: 76,
    tags: ["16h Steep", "Smooth"]
  },
  {
    id: 5,
    name: "Rose Gold Pistachio Croissant",
    price: 8.00,
    description: "Flaky, double-baked artisanal French croissant filled with rich Sicilian pistachio cream, glazed with gold and candied rose petals.",
    category: "pastries",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviewsCount: 167,
    tags: ["Freshly Baked", "Pistachio"]
  },
  {
    id: 6,
    name: "Smoked Salmon Brioche Tartine",
    price: 14.50,
    description: "Toasted brioche, organic wild-caught smoked salmon, hand-whipped caviar cream cheese, capers, and a dust of fresh dill.",
    category: "pastries",
    price: 14.50,
    description: "Toasted brioche, organic wild-caught smoked salmon, hand-whipped caviar cream cheese, capers, and fresh dill.",
    category: "pastries",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 53,
    tags: ["Luxury Brunch"]
  },
  {
    id: 7,
    name: "Ceremonial Matcha Cortado",
    price: 7.00,
    description: "Premium ceremonial-grade Uji matcha hand-whipped and layered with sweet vanilla-infused oat milk and microfoam.",
    category: "brewed",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    reviewsCount: 61,
    tags: ["Ceremonial", "Antioxidants"]
  },
  {
    id: 8,
    name: "Panama Geisha Pour-Over",
    price: 16.00,
    description: "The crown jewel of coffee beans. Hand-brewed with a V60 to express exquisite, complex jasmine, bergamot, and peach notes.",
    category: "brewed",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    reviewsCount: 42,
    tags: ["Rare Origin", "Geisha"]
  }
];

interface CartItem {
  id: string; // unique cart identifier
  product: Product;
  size: 'Regular' | 'Grande' | 'Royal';
  milk: 'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'No Milk';
  sweetness: 'Standard' | 'Half Sweet' | 'Unsweetened';
  quantity: number;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Navigation states
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'offers' | 'contact' | 'tracking'>('home');

  // Selected menu category filter
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<string>('all');

  // Shopping Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Selected product state for customization modal
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<'Regular' | 'Grande' | 'Royal'>('Regular');
  const [selectedMilk, setSelectedMilk] = useState<'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'No Milk'>('Whole Milk');
  const [selectedSweetness, setSelectedSweetness] = useState<'Standard' | 'Half Sweet' | 'Unsweetened'>('Standard');

  // Auth Modal state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [placedOrderDetails, setPlacedOrderDetails] = useState<{ id: string; time: string; address: string; total: number } | null>(null);

  // Order Tracking simulator state
  const [trackingStep, setTrackingStep] = useState<number>(0);
  const [trackingProgress, setTrackingProgress] = useState<number>(0);
  const [trackingTimer, setTrackingTimer] = useState<number>(15);

  // Virtual Barista State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiChat, setAiChat] = useState<ChatMessage[]>([
    { role: 'model', text: "Greetings, guest. Welcome to Brew Haven. I am Aurelia, your digital coffee sommelier. Allow me to recommend an exquisite pairing or custom-craft your dream sensory profile. What flavors are you desiring today?" }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const aiEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of AI chat
  useEffect(() => {
    aiEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat, isAiLoading]);

  // Order Tracking Simulation Loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeTab === 'tracking' && trackingStep < 3) {
      interval = setInterval(() => {
        setTrackingTimer((prev) => {
          if (prev <= 1) {
            // Next step
            setTrackingStep((step) => {
              const nextStep = step + 1;
              if (nextStep === 3) {
                setTrackingProgress(100);
              } else {
                setTrackingProgress((nextStep / 3) * 100);
              }
              return nextStep;
            });
            return 15; // reset timer for next phase
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeTab, trackingStep]);

  // Sync theme to document body
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Customization cost calculation
  const getCustomizationPriceModifier = (size: string, milk: string) => {
    let modifier = 0;
    if (size === 'Grande') modifier += 1.00;
    if (size === 'Royal') modifier += 2.00;
    if (milk === 'Oat Milk' || milk === 'Almond Milk') modifier += 0.75;
    return modifier;
  };

  // Add Item with options
  const handleOpenCustomization = (product: Product) => {
    setCustomizingProduct(product);
    setSelectedSize('Regular');
    setSelectedMilk('Whole Milk');
    setSelectedSweetness('Standard');
  };

  const handleAddToCart = () => {
    if (!customizingProduct) return;
    
    const uniqueId = `${customizingProduct.id}-${selectedSize}-${selectedMilk}-${selectedSweetness}`;
    const existingIndex = cart.findIndex((item) => item.id === uniqueId);
    
    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, {
        id: uniqueId,
        product: customizingProduct,
        size: selectedSize,
        milk: selectedMilk,
        sweetness: selectedSweetness,
        quantity: 1
      }]);
    }
    
    setCustomizingProduct(null);
    setIsCartOpen(true);
  };

  const handleInstantBuyNow = (product: Product) => {
    const item: CartItem = {
      id: `${product.id}-Regular-Whole Milk-Standard`,
      product,
      size: 'Regular',
      milk: 'Whole Milk',
      sweetness: 'Standard',
      quantity: 1
    };
    setCart([item]);
    setIsCheckoutOpen(true);
  };

  const updateCartQuantity = (id: string, amount: number) => {
    const updated = cart.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[];
    setCart(updated);
  };

  const removeCartItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => {
      const basePrice = item.product.price;
      const mod = getCustomizationPriceModifier(item.size, item.milk);
      return sum + (basePrice + mod) * item.quantity;
    }, 0);
  };

  // Auth Logic
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'login') {
      if (!loginEmail || !loginPassword) return;
      setIsLoggedIn(true);
      setUser({ name: loginEmail.split('@')[0].toUpperCase(), email: loginEmail });
    } else {
      if (!signupName || !signupEmail || !signupPassword) return;
      setIsLoggedIn(true);
      setUser({ name: signupName, email: signupEmail });
    }
    setIsAuthOpen(false);
  };

  // Checkout submit logic
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 'details') {
      if (!shippingName || !shippingAddress || !shippingPhone) return;
      setCheckoutStep('payment');
    } else if (checkoutStep === 'payment') {
      if (!cardNumber || !cardExpiry || !cardCVV) return;
      
      const orderId = 'BH-' + Math.floor(100000 + Math.random() * 900000);
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setPlacedOrderDetails({
        id: orderId,
        time: currentTime,
        address: shippingAddress,
        total: calculateTotal()
      });
      
      // Clear cart & trigger success
      setCart([]);
      setCheckoutStep('success');
      setTrackingStep(0);
      setTrackingProgress(0);
      setTrackingTimer(15);
    }
  };

  const startTrackingOrder = () => {
    setIsCheckoutOpen(false);
    setActiveTab('tracking');
  };

  // Virtual Barista Message Trigger
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMsg = aiInput;
    setAiInput('');
    setAiChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);

    try {
      const chatHistory = aiChat.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        text: msg.text
      }));

      const res = await fetch('/api/barista/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, chatHistory })
      });

      const data = await res.json();
      if (res.ok) {
        setAiChat(prev => [...prev, { role: 'model', text: data.text }]);
      } else {
        setAiChat(prev => [...prev, { role: 'model', text: data.error || "I encounter a minor glitch with my steam lever. Let me clean the portafilter and try again." }]);
      }
    } catch (err) {
      console.error(err);
      setAiChat(prev => [...prev, { role: 'model', text: "Forgive me, the communication line to the master roaster was temporarily interrupted. Let's try again in a moment." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 lg:border-[12px] border-4 border-[#D4A373] flex flex-col ${theme === 'dark' ? 'bg-[#1C120C] text-[#F8F4E8]' : 'bg-[#F8F4E8] text-[#3E2723]'}`}>
      
      {/* 1. Header/Navbar */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${theme === 'dark' ? 'bg-[#1C120C]/90 border-[#3E2723]/20' : 'bg-[#F8F4E8]/90 border-[rgba(183,121,69,0.2)]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-full border border-[#D4A373] flex items-center justify-center text-[#3E2723] dark:text-[#F8F4E8]">
              <Coffee className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h1 className="font-serif text-2xl font-bold tracking-[1px] text-coffee-dark dark:text-[#F8F4E8] uppercase leading-tight">
                Brew Haven
              </h1>
              <span className="text-[9px] tracking-[0.25em] uppercase font-serif text-[#B77945] block">Luxury Café</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <button 
              onClick={() => setActiveTab('home')} 
              className={`pb-1 border-b-2 text-[13px] uppercase tracking-[1.5px] font-medium transition-all ${activeTab === 'home' ? 'border-[#B77945] text-[#B77945]' : 'border-transparent hover:text-[#B77945]'}`}
            >
              Collection
            </button>
            <button 
              onClick={() => setActiveTab('menu')} 
              className={`pb-1 border-b-2 text-[13px] uppercase tracking-[1.5px] font-medium transition-all ${activeTab === 'menu' ? 'border-[#B77945] text-[#B77945]' : 'border-transparent hover:text-[#B77945]'}`}
            >
              Menu
            </button>
            <button 
              onClick={() => setActiveTab('offers')} 
              className={`pb-1 border-b-2 text-[13px] uppercase tracking-[1.5px] font-medium transition-all ${activeTab === 'offers' ? 'border-[#B77945] text-[#B77945]' : 'border-transparent hover:text-[#B77945]'}`}
            >
              Gifts
            </button>
            <button 
              onClick={() => setActiveTab('contact')} 
              className={`pb-1 border-b-2 text-[13px] uppercase tracking-[1.5px] font-medium transition-all ${activeTab === 'contact' ? 'border-[#B77945] text-[#B77945]' : 'border-transparent hover:text-[#B77945]'}`}
            >
              Our Story
            </button>
            {placedOrderDetails && (
              <button 
                onClick={() => setActiveTab('tracking')} 
                className={`pb-1 border-b-2 text-[13px] uppercase tracking-[1.5px] font-medium transition-all flex items-center gap-1.5 ${activeTab === 'tracking' ? 'border-[#B77945] text-[#B77945]' : 'border-transparent hover:text-[#B77945]'}`}
              >
                Track Order
                <span className="w-2 h-2 rounded-full bg-[#B77945] animate-ping"></span>
              </button>
            )}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
              className="p-2 rounded-full border border-[#D4A373]/30 bg-transparent cursor-pointer hover:bg-gray-100 dark:hover:bg-[#3E2723]/40 transition-colors"
              title={theme === 'light' ? 'Switch to Midnight Roast (Dark Mode)' : 'Switch to Golden Cream (Light Mode)'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-coffee-dark" /> : <Sun className="w-4 h-4 text-[#D4A373]" />}
            </button>

            {/* Shopping Cart Pill */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-none border border-[#3E2723] dark:border-cream bg-[#3E2723] dark:bg-transparent text-white dark:text-cream hover:bg-[#B77945] dark:hover:bg-[#B77945] transition-all flex items-center justify-center cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#D4A373] text-white font-bold text-[9px] rounded-full flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>

            {/* User Account Button */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="hidden lg:flex flex-col items-end">
                  <span className="text-[9px] font-bold font-serif text-[#B77945] uppercase tracking-wider">Guest</span>
                  <span className="text-xs font-semibold truncate max-w-[100px]">{user?.name}</span>
                </div>
                <button 
                  onClick={() => { setIsLoggedIn(false); setUser(null); }}
                  className="px-3 py-1 rounded-none border border-[#B77945] bg-[#3E2723]/10 hover:bg-[#B77945]/20 text-[10px] font-bold uppercase tracking-wider transition-all"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button 
                onClick={() => { setAuthMode('login'); setIsAuthOpen(true); }}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-none bg-[#3E2723] dark:bg-cream text-white dark:text-[#3E2723] hover:bg-[#B77945] dark:hover:bg-[#B77945] dark:hover:text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTENT VIEW CONTROLLER */}

      {/* VIEW A: HOME */}
      {activeTab === 'home' && (
        <main>
          {/* Hero Banner */}
          <section className="relative overflow-hidden py-16 lg:py-24 px-4 sm:px-6 lg:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text Left */}
              <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
                <span className="badge-luxury">Special Reserve 2026</span>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight text-coffee-dark dark:text-[#F8F4E8]">
                  The Art of <br />
                  <span className="accent-text">Exceptional</span> Roasts
                </h1>
                <p className="max-w-[500px] text-sm sm:text-base leading-relaxed opacity-80 font-sans">
                  Experience a symphony of caramel undertones and rare single-origin beans, hand-crafted for the most discerning palates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
                  <button 
                    onClick={() => setActiveTab('menu')}
                    className="btn-primary-luxury px-8 py-3.5 font-bold tracking-wider hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    Secure Order
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setIsAiOpen(true)}
                    className="btn-secondary-luxury px-8 py-3.5 font-bold tracking-wider hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-2 dark:bg-transparent dark:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-[#3E2723]"
                  >
                    Consult Barista
                    <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  </button>
                </div>

                {/* Micro Features */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[rgba(183,121,69,0.2)] dark:border-coffee-dark/40 w-full">
                  <div>
                    <span className="block font-serif text-3xl font-bold text-[#B77945]">100%</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75">Ethically Sourced</span>
                  </div>
                  <div>
                    <span className="block font-serif text-3xl font-bold text-[#B77945]">16 Hrs</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75">Slow Cold Drip</span>
                  </div>
                  <div>
                    <span className="block font-serif text-3xl font-bold text-[#B77945]">98.4%</span>
                    <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75">Barista Precision</span>
                  </div>
                </div>
              </div>

              {/* Image Right */}
              <div className="lg:col-span-5 relative">
                <div className="relative border border-[#D4A373] p-2 bg-white dark:bg-coffee-dark/20">
                  <img 
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop" 
                    alt="Elegant luxury coffee cup with latte art on a wooden counter with warm lights" 
                    className="w-full h-[450px] object-cover rounded-none grayscale-15 hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#3E2723] text-white border border-[#D4A373]/30">
                    <div className="flex justify-between items-center">
                      <div className="text-left">
                        <span className="text-[9px] uppercase tracking-[2px] text-[#D4A373] font-serif font-bold block">Featured Blend</span>
                        <h4 className="font-serif text-base font-bold">Panama Geisha Micro-Lot</h4>
                      </div>
                      <span className="price-text text-lg">$16.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Coffee Customizer/Sommelier Teaser */}
          <section className="py-16 bg-[#F0E6D2] dark:bg-[#251911]/60 transition-colors duration-300 border-t border-b border-[rgba(183,121,69,0.15)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="bg-white dark:bg-[#1C120C] border border-[#D4A373] p-8 md:p-12 relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-8 space-y-4 text-left">
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#B77945] font-serif block">Meet Your Sommelier</span>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
                      Undecided on the Perfect Roast?
                    </h2>
                    <p className="text-sm max-w-2xl leading-relaxed opacity-80">
                      Consult **Aurelia**, our virtual artisanal barista trained in flavor profile chemistry. Tell her what aromas you prefer—fruity, chocolatey, bold, or floral—and let her design your personalized recipe.
                    </p>
                    <div className="pt-4 flex flex-wrap gap-3">
                      <button 
                        onClick={() => { setIsAiOpen(true); }}
                        className="btn-primary-luxury px-6 py-3 font-bold text-xs tracking-wider flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4 text-[#D4A373]" />
                        Initiate Tasting Session
                      </button>
                    </div>
                  </div>
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="relative">
                      <div className="w-36 h-36 border border-[#D4A373]/30 flex items-center justify-center">
                        <div className="w-28 h-28 bg-[#3E2723] flex flex-col items-center justify-center border border-[#D4A373]/30">
                          <Coffee className="w-8 h-8 text-[#D4A373] animate-pulse" />
                          <span className="text-[9px] font-bold text-[#D4A373] mt-1.5 uppercase tracking-wider font-serif">Aurelia AI</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Best Sellers (Interactive Showcase) */}
          <section className="py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto text-center">
            <div className="space-y-4 mb-12">
              <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Brew Haven Masterpieces</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
                Signature Best Sellers
              </h2>
              <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRODUCTS.slice(0, 3).map((product) => (
                <div 
                  key={product.id}
                  className="menu-item-card flex flex-col text-left space-y-4 dark:bg-[#1C120C] dark:border-coffee-dark/40"
                >
                  <div className="relative h-64 overflow-hidden bg-[#3E2723]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-[#3E2723] text-[#D4A373] px-3 py-1 text-[9px] font-bold font-serif uppercase tracking-[1px] border border-[#D4A373]/30">
                      ★ Best Seller
                    </div>
                  </div>

                  <div className="flex flex-col flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg font-bold text-[#3E2723] dark:text-cream hover:text-[#B77945] transition-colors">{product.name}</h3>
                      <span className="price-text text-base">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="text-xs opacity-75 line-clamp-2 leading-relaxed flex-grow">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-1 text-[#D4A373] pt-1">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-[11px] font-bold font-mono text-coffee-dark dark:text-cream">{product.rating}</span>
                      <span className="text-[10px] opacity-60">({product.reviewsCount} reviews)</span>
                    </div>
                    
                    <div className="pt-3 grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => handleOpenCustomization(product)}
                        className="btn-secondary-luxury py-2 text-[10px] tracking-wider uppercase transition-colors cursor-pointer dark:bg-transparent dark:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-[#3E2723]"
                      >
                        Customize
                      </button>
                      <button 
                        onClick={() => handleInstantBuyNow(product)}
                        className="btn-primary-luxury py-2 text-[10px] tracking-wider uppercase transition-all cursor-pointer"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Special Experience Highlight */}
          <section className="py-16 bg-[#F8F4E8] dark:bg-[#1C120C] text-center border-t border-b border-[rgba(183,121,69,0.15)]">
            <div className="max-w-4xl mx-auto px-4 space-y-8 text-center">
              <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">The Gold Standard</span>
              <h2 className="font-serif text-4xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">The Micro-Lot Philosophy</h2>
              <p className="text-sm md:text-base leading-relaxed opacity-80 max-w-2xl mx-auto">
                Every bean that arrives at Brew Haven is treated with absolute reverence. We roast in ultra-small batches under computerized airflow control, ensuring the absolute maximum expression of regional terroir—whether it is the floral notes of Yirgacheffe or the volcanic caramel depth of Antigua.
              </p>
              <div className="flex justify-center gap-8 pt-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border border-[#B77945]/30 flex items-center justify-center text-[#B77945] mb-2 bg-white dark:bg-[#251911]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider font-serif">Single Origin</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border border-[#B77945]/30 flex items-center justify-center text-[#B77945] mb-2 bg-white dark:bg-[#251911]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider font-serif">Precision Brewed</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border border-[#B77945]/30 flex items-center justify-center text-[#B77945] mb-2 bg-white dark:bg-[#251911]">
                    <Heart className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider font-serif">Exquisite Service</span>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Testimonials */}
          <section className="py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Guest Reflections</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
                Exquisite Reviews
              </h2>
              <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "The Lavender Gold Latte is a masterclass in balance. The lavender notes are subtle, never soapy, and the honey brings out an incredible floral depth. Exceptional design.",
                  author: "Julianne Croft",
                  role: "Coffee Aficionado & Culinary Critic",
                  stars: 5
                },
                {
                  quote: "Aurelia suggested the Panama Geisha pour-over when I mentioned I desired citrus notes. It tasted of jasmine, blood orange, and sweet peaches. Truly a divine sommelier recommendations.",
                  author: "Alastair Vance",
                  role: "SCA Certified Barista Champion",
                  stars: 5
                },
                {
                  quote: "The atmosphere here is pure tranquility. It brings the absolute best of Kyoto slow cold brew style paired with magnificent French pastries. Brew Haven is an absolute luxury boutique.",
                  author: "Genevieve Thorne",
                  role: "Luxury Lifestyle Director",
                  stars: 5
                }
              ].map((t, idx) => (
                <div 
                  key={idx}
                  className="p-8 bg-white dark:bg-[#1C120C] border border-[#F0E6D2] dark:border-coffee-dark/20 text-left relative"
                >
                  <div className="flex gap-1 text-[#D4A373] mb-4">
                    {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                  </div>
                  <p className="text-xs italic opacity-80 leading-relaxed mb-6 font-sans">
                    "{t.quote}"
                  </p>
                  <div className="border-t border-gray-100 dark:border-coffee-dark/20 pt-4 text-left">
                    <h5 className="font-serif font-bold text-sm text-[#3E2723] dark:text-cream">{t.author}</h5>
                    <span className="text-[10px] uppercase tracking-wider opacity-60 font-medium block mt-0.5">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* VIEW B: FEATURED MENU */}
      {activeTab === 'menu' && (
        <main className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center space-y-4 mb-12">
            <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Artisanal Selections</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
              The Brew Haven Menu
            </h2>
            <p className="max-w-2xl mx-auto text-sm opacity-80 leading-relaxed">
              Every bean is sourced from single-origin organic estates and roasted with our master profile. Explore signature creations, cold slow-drips, and gourmet freshly baked delicacies.
            </p>
            <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
          </div>

          {/* Category Filters */}
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {['all', 'espresso', 'brewed', 'cold', 'pastries'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedMenuCategory(cat)}
                className={`px-5 py-2 rounded-none font-bold text-[11px] uppercase tracking-[1.5px] transition-all cursor-pointer ${
                  selectedMenuCategory === cat 
                    ? 'bg-[#B77945] text-white border border-[#B77945]' 
                    : 'border border-[#D4A373]/30 bg-transparent text-[#3E2723] dark:text-cream hover:bg-[#B77945]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.filter(p => selectedMenuCategory === 'all' || p.category === selectedMenuCategory).map((product) => (
              <div 
                key={product.id}
                className="menu-item-card flex flex-col text-left space-y-4 dark:bg-[#1C120C] dark:border-coffee-dark/40"
              >
                <div className="relative h-60 overflow-hidden bg-[#3E2723]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-[#3E2723] text-[#D4A373] px-3 py-1 text-[10px] font-mono font-bold border border-[#D4A373]/30">
                    ${product.price.toFixed(2)}
                  </div>
                </div>

                <div className="flex flex-col flex-grow space-y-2">
                  <div className="flex flex-wrap gap-1.5 mb-1">
                    {product.tags.map((t, i) => (
                      <span key={i} className="text-[8px] font-bold uppercase tracking-[1px] px-2 py-0.5 rounded-none bg-[#F0E6D2] dark:bg-[#3E2723] text-[#3E2723] dark:text-cream border border-[#D4A373]/20">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="font-serif text-lg font-bold text-[#3E2723] dark:text-cream group-hover:text-[#B77945] transition-colors">{product.name}</h3>
                  <p className="text-xs opacity-75 line-clamp-3 leading-relaxed flex-grow">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center gap-1 text-[#D4A373] pt-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-[11px] font-bold font-mono text-coffee-dark dark:text-cream">{product.rating}</span>
                    <span className="text-[10px] opacity-60">({product.reviewsCount} reviews)</span>
                  </div>
                  
                  <div className="pt-3 grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleOpenCustomization(product)}
                      className="btn-secondary-luxury py-2 text-[10px] tracking-wider uppercase transition-colors cursor-pointer dark:bg-transparent dark:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-[#3E2723]"
                    >
                      Customize
                    </button>
                    <button 
                      onClick={() => handleInstantBuyNow(product)}
                      className="btn-primary-luxury py-2 text-[10px] tracking-wider uppercase transition-all cursor-pointer"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* VIEW C: SPECIAL OFFERS */}
      {activeTab === 'offers' && (
        <main className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center space-y-4 mb-12">
            <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Boutique Exclusives</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
              Special Offers & Experiences
            </h2>
            <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-[#D4A373] p-8 flex flex-col justify-between space-y-6 bg-[#3E2723] text-white text-left">
              <div className="space-y-3">
                <span className="text-[9px] uppercase tracking-[2px] text-[#D4A373] font-serif font-bold block">Linger Longer</span>
                <h3 className="font-serif text-2xl font-bold text-[#F8F4E8]">Gourmet Morning Ritual</h3>
                <p className="text-xs leading-relaxed opacity-80">
                  Every weekday from 7:00 AM to 10:00 AM, select any Signature Espresso paired with our Rose Gold Pistachio Croissant for an exquisite combination of aromas.
                </p>
                <div className="text-2xl font-bold font-mono text-[#D4A373] pt-4">$13.50 <span className="text-xs line-through opacity-50 font-normal text-white">$16.50</span></div>
              </div>
              <button 
                onClick={() => setActiveTab('menu')}
                className="btn-primary-luxury w-full py-3 text-xs tracking-wider cursor-pointer"
              >
                View Menu Options
              </button>
            </div>

            <div className="border border-[#F0E6D2] dark:border-coffee-dark/20 p-8 flex flex-col justify-between space-y-6 bg-white dark:bg-[#1C120C] text-left">
              <div className="space-y-3">
                <span className="text-[9px] uppercase tracking-[2px] text-[#B77945] font-serif font-bold block">Connoisseur Club</span>
                <h3 className="font-serif text-2xl font-bold text-[#3E2723] dark:text-cream">The Taster Subscription</h3>
                <p className="text-xs leading-relaxed opacity-80">
                  Receive 250g of our fresh single-origin roasted micro-lots selected weekly by Aurelia, shipped straight to your doorstep, accompanied by delicate pairing instructions.
                </p>
                <div className="text-2xl font-bold font-mono text-[#B77945] pt-4">$39.00 <span className="text-xs font-normal opacity-60">/ Month</span></div>
              </div>
              <button 
                onClick={() => setIsAiOpen(true)}
                className="btn-secondary-luxury w-full py-3 text-xs tracking-wider cursor-pointer dark:bg-transparent dark:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-[#3E2723]"
              >
                Consult Aurelia on Roast
              </button>
            </div>
          </div>
        </main>
      )}

      {/* VIEW D: CONTACT US */}
      {activeTab === 'contact' && (
        <main className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center space-y-4 mb-12">
            <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Locate Our Boutique</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
              Contact & Hours
            </h2>
            <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-[#3E2723] dark:text-cream">Brew Haven Lounge</h3>
                <p className="opacity-80 text-xs leading-relaxed">
                  Located in the heart of the luxury shopping quarter. Built with custom-designed warm lighting, brass accents, and serene seating alcoves.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 border border-[#B77945]/30 text-[#B77945] bg-white dark:bg-[#1C120C]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-sm text-[#3E2723] dark:text-cream">Boutique Address</h5>
                    <p className="text-xs opacity-80 mt-1">742 Cashmere Boulevard, Level 4, Luxe Quarter</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-[#B77945]/30 text-[#B77945] bg-white dark:bg-[#1C120C]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-sm text-[#3E2723] dark:text-cream">Opening Hours</h5>
                    <p className="text-xs opacity-80 mt-1">Mon - Fri: 7:00 AM - 9:00 PM</p>
                    <p className="text-xs opacity-80 mt-0.5">Sat - Sun: 8:00 AM - 10:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 border border-[#B77945]/30 text-[#B77945] bg-white dark:bg-[#1C120C]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-sm text-[#3E2723] dark:text-cream">Reservations & Catering</h5>
                    <p className="text-xs opacity-80 mt-1">+1 (800) BREW-HAVEN</p>
                    <p className="text-xs opacity-80 mt-0.5">concierge@brewhaven.cafe</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="lg:col-span-7 border border-[#D4A373] p-4 bg-white dark:bg-coffee-dark/20 h-[400px] flex flex-col justify-between">
              <div className="flex-grow bg-gradient-to-br from-[#F8F4E8] to-[#E5DEC9] dark:from-[#3E2723]/30 dark:to-[#25150D]/40 flex flex-col items-center justify-center relative overflow-hidden">
                <MapPin className="w-10 h-10 text-[#B77945] animate-bounce" />
                <span className="font-serif font-bold text-base mt-2 text-[#3E2723] dark:text-cream">742 Cashmere Boulevard</span>
                <span className="text-[10px] uppercase tracking-wider opacity-60 mt-1 font-mono">Brew Haven GPS Coordinates Locked</span>
                
                {/* Decorative maps grids */}
                <div className="absolute inset-0 opacity-10 pointer-events-none border-t border-b border-r border-l border-coffee-dark/20 grid grid-cols-6 grid-rows-6">
                  {[...Array(36)].map((_, i) => <div key={i} className="border-r border-b border-coffee-dark"></div>)}
                </div>
              </div>
              <div className="pt-4 flex items-center justify-between text-[10px] uppercase tracking-wider font-mono font-bold text-[#B77945]">
                <span>Map Scale: 1:500</span>
                <span>Latitude/Longitude Locked</span>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* VIEW E: ORDER TRACKING */}
      {activeTab === 'tracking' && placedOrderDetails && (
        <main className="py-12 max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-4 mb-8">
            <span className="text-[10px] uppercase tracking-[3px] font-serif font-bold text-[#B77945] block">Real-Time Crafting</span>
            <h2 className="font-serif text-3xl font-bold text-[#3E2723] dark:text-[#F8F4E8]">
              Sensory Craft Tracking
            </h2>
            <div className="w-16 h-0.5 bg-[#B77945] mx-auto"></div>
          </div>

          <div className="bg-white dark:bg-[#1C120C] border border-[#D4A373] p-8 space-y-8 text-left">
            
            {/* Order Details header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#F0E6D2] dark:border-coffee-dark/20 pb-6 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider opacity-60 font-mono">Order Reference</span>
                <h4 className="font-serif text-xl font-bold text-[#B77945] mt-1">{placedOrderDetails.id}</h4>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider opacity-60 font-mono">Est. Crafting Time</span>
                <h4 className="font-serif text-lg font-bold mt-1 text-[#3E2723] dark:text-cream">Ready in {trackingStep === 3 ? "0" : trackingTimer} seconds</h4>
              </div>
            </div>

            {/* Tracking Progress Bar */}
            <div className="relative">
              <div className="h-1.5 w-full bg-gray-100 dark:bg-[#3E2723] overflow-hidden">
                <div 
                  className="h-full bg-[#B77945] transition-all duration-1000"
                  style={{ width: `${trackingProgress || 5}%` }}
                ></div>
              </div>
            </div>

            {/* Timeline Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
              {[
                {
                  title: "Order Secured",
                  desc: "Sensory order approved & queue secured.",
                  icon: CheckCircle,
                  step: 0
                },
                {
                  title: "Bean Selection",
                  desc: "Wehing single-origin micro-lot beans.",
                  icon: Compass,
                  step: 1
                },
                {
                  title: "Artisanal Brewing",
                  desc: "Water heat locked at 94°C & slow brewed.",
                  icon: Coffee,
                  step: 2
                },
                {
                  title: "Sip Ready",
                  desc: "Infused with gold, plated, and ready.",
                  icon: Sparkles,
                  step: 3
                }
              ].map((s) => {
                const StepIcon = s.icon;
                const isCompleted = trackingStep >= s.step;
                const isCurrent = trackingStep === s.step;
                
                return (
                  <div key={s.step} className={`space-y-2 transition-all ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                        isCompleted ? 'bg-[#3E2723] text-white border-[#D4A373]' : 'border-gray-300 dark:border-coffee-dark'
                      } ${isCurrent ? 'animate-bounce' : ''}`}>
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <h5 className="font-bold text-sm font-serif">{s.title}</h5>
                    </div>
                    <p className="text-xs leading-relaxed opacity-75 pl-13">{s.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Simulated live video map feed placeholder */}
            <div className="border border-dashed border-[#D4A373] p-6 bg-[#F8F4E8] dark:bg-coffee-dark/20 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-left">
                <span className="text-[9px] uppercase tracking-[2px] text-[#B77945] font-serif font-bold block">Barista Station Live Feed</span>
                <h5 className="font-serif font-bold text-sm text-[#3E2723] dark:text-cream">Station 4: Master Craftsman Brew</h5>
                <p className="text-xs opacity-75">Your geisha beans are currently being ground to a precise 650-micron profile.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
                <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-green-600">SECURE LIVE FEED</span>
              </div>
            </div>
          </div>
        </main>
      )}


      {/* 3. FLOATING ARTISANAL VIRTUAL BARISTA DRAWER */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end`}>
        {isAiOpen ? (
          <div className="w-[360px] sm:w-[400px] h-[500px] bg-white dark:bg-[#1C120C] border border-[#D4A373] rounded-none shadow-xl overflow-hidden flex flex-col transition-all duration-300">
            
            {/* Header */}
            <div className="p-4 bg-[#3E2723] text-white flex items-center justify-between border-b border-[#D4A373]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-[#D4A373] flex items-center justify-center bg-[#3E2723]">
                  <Coffee className="w-5 h-5 text-[#D4A373]" />
                </div>
                <div className="text-left">
                  <h4 className="font-serif font-bold text-sm text-[#F8F4E8] uppercase tracking-[1px]">Aurelia</h4>
                  <span className="text-[9px] tracking-widest text-[#D4A373] uppercase block mt-0.5">Virtual Sommelier</span>
                </div>
              </div>
              <button 
                onClick={() => setIsAiOpen(false)}
                className="p-1.5 hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chats messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-[#F8F4E8]/20 dark:bg-coffee-dark/10">
              {aiChat.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3.5 text-xs leading-relaxed text-left ${
                    msg.role === 'user' 
                      ? 'bg-[#B77945] text-white' 
                      : 'bg-white dark:bg-[#251911] text-coffee-dark dark:text-white border border-[#F0E6D2] dark:border-coffee-dark/40 shadow-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-[#251911] border border-[#F0E6D2] dark:border-coffee-dark/40 p-4 space-y-1.5 flex items-center gap-2 text-left">
                    <span className="w-1.5 h-1.5 bg-[#B77945] animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-[#B77945] animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 bg-[#B77945] animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    <span className="text-[10px] opacity-60 ml-1 font-mono uppercase tracking-wider">Brewing response...</span>
                  </div>
                </div>
              )}
              <div ref={aiEndRef} />
            </div>

            {/* Footer Input */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-[#F0E6D2] dark:border-coffee-dark/30 flex gap-2">
              <input 
                type="text" 
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask about flavors, beans, or pairing notes..." 
                className="flex-grow px-4 py-2.5 rounded-none border border-gray-300 dark:border-coffee-dark bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
              />
              <button 
                type="submit"
                disabled={isAiLoading || !aiInput.trim()}
                className="p-2.5 rounded-none bg-[#3E2723] text-white hover:bg-[#B77945] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button 
            onClick={() => setIsAiOpen(true)}
            className="px-5 py-3.5 rounded-none bg-[#3E2723] text-white hover:bg-[#B77945] transition-all flex items-center gap-2 cursor-pointer border border-[#D4A373] hover:scale-[1.01]"
          >
            <Sparkles className="w-4 h-4 text-[#D4A373] animate-pulse" />
            <span className="font-serif text-xs font-bold tracking-[1.5px] uppercase">Consult Aurelia</span>
          </button>
        )}
      </div>

      {/* 4. SHOPPING CART OVERLAY DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white dark:bg-[#1C120C] h-full flex flex-col shadow-xl animate-slide-left border-l border-[#D4A373]">
            
            {/* Header */}
            <div className="p-6 border-b border-[#F0E6D2] dark:border-coffee-dark/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#B77945]" />
                <h3 className="font-serif text-lg font-bold text-[#3E2723] dark:text-cream uppercase tracking-[1px]">Your Brew Cart</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-coffee-dark text-gray-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items list */}
            <div className="flex-grow p-6 overflow-y-auto space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <Coffee className="w-12 h-12 text-[#D4A373] opacity-60 animate-pulse" />
                  <h4 className="font-serif text-base font-bold text-[#3E2723] dark:text-cream">The Cart is Empty</h4>
                  <p className="text-xs opacity-70 max-w-[240px]">No exquisite beverages have been secured. Add some signature recipes from the menu.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); setActiveTab('menu'); }}
                    className="btn-primary-luxury px-6 py-2.5 text-[10px] tracking-wider uppercase"
                  >
                    View Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => {
                  const modifier = getCustomizationPriceModifier(item.size, item.milk);
                  const totalItemPrice = (item.product.price + modifier) * item.quantity;
                  
                  return (
                    <div key={item.id} className="flex gap-4 border-b border-[#F0E6D2] dark:border-coffee-dark/20 pb-4">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-16 h-16 object-cover border border-[#D4A373]/30"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow text-left space-y-1">
                        <div className="flex justify-between items-start">
                          <h5 className="font-bold text-sm font-serif text-[#3E2723] dark:text-cream">{item.product.name}</h5>
                          <button 
                            onClick={() => removeCartItem(item.id)}
                            className="text-red-500 hover:text-red-700 p-0.5"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Custom Options text */}
                        <div className="flex flex-wrap gap-x-2 text-[8px] font-bold text-[#B77945] font-serif uppercase tracking-widest">
                          <span>{item.size}</span>
                          <span>•</span>
                          <span>{item.milk}</span>
                          <span>•</span>
                          <span>{item.sweetness}</span>
                        </div>

                        {/* Qty & Price */}
                        <div className="flex justify-between items-center pt-1">
                          <div className="flex items-center gap-2 border border-gray-300 dark:border-coffee-dark rounded-none px-2 py-0.5">
                            <button 
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="p-0.5"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold font-mono px-1">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="p-0.5"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold font-mono text-[#B77945]">${totalItemPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Total summary footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#F0E6D2] dark:border-coffee-dark/30 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-serif font-bold text-base text-[#3E2723] dark:text-cream">Order Total</span>
                  <span className="text-xl font-bold font-mono text-[#B77945]">${calculateTotal().toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); setCheckoutStep('details'); }}
                  className="btn-primary-luxury w-full py-4 text-xs tracking-wider uppercase cursor-pointer"
                >
                  Proceed to Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. CUSTOMIZATION SELECTION MODAL */}
      {customizingProduct && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-[#1C120C] border border-[#D4A373] rounded-none overflow-hidden shadow-xl flex flex-col max-h-[90vh]">
            
            {/* Header image */}
            <div className="relative h-48 sm:h-56 bg-[#3E2723]">
              <img 
                src={customizingProduct.image} 
                alt={customizingProduct.name} 
                className="w-full h-full object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setCustomizingProduct(null)}
                className="absolute top-4 right-4 p-1.5 bg-black/50 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-grow text-left space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#3E2723] dark:text-cream">{customizingProduct.name}</h3>
                <p className="text-xs opacity-85 mt-1.5 leading-relaxed">{customizingProduct.description}</p>
              </div>

              {/* Option 1: Size */}
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[1.5px] text-[#B77945] font-serif font-bold block">Select Size</span>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Regular', desc: '12 oz' },
                    { label: 'Grande', desc: '16 oz (+$1.00)' },
                    { label: 'Royal', desc: '20 oz (+$2.00)' }
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSelectedSize(s.label as any)}
                      className={`p-3 border text-center transition-all cursor-pointer rounded-none ${
                        selectedSize === s.label 
                          ? 'border-[#B77945] bg-[#B77945]/5 text-[#3E2723] dark:text-cream font-bold' 
                          : 'border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs'
                      }`}
                    >
                      <span className="block text-xs font-bold">{s.label}</span>
                      <span className="text-[9px] opacity-60 font-mono mt-0.5 block">{s.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Milk */}
              {customizingProduct.category !== 'pastries' && (
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-[1.5px] text-[#B77945] font-serif font-bold block">Select Milk Alternative</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: 'Whole Milk', desc: 'Dairy' },
                      { label: 'Oat Milk', desc: '+$0.75' },
                      { label: 'Almond Milk', desc: '+$0.75' },
                      { label: 'No Milk', desc: 'Pure' }
                    ].map((m) => (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() => setSelectedMilk(m.label as any)}
                        className={`p-2 border text-center transition-all cursor-pointer rounded-none ${
                          selectedMilk === m.label 
                            ? 'border-[#B77945] bg-[#B77945]/5 text-[#3E2723] dark:text-cream font-bold' 
                            : 'border-gray-200 dark:border-coffee-dark/40 bg-transparent text-[11px]'
                        }`}
                      >
                        <span className="block font-semibold">{m.label}</span>
                        <span className="text-[9px] opacity-65 font-mono block mt-0.5">{m.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Option 3: Sweetness */}
              {customizingProduct.category !== 'pastries' && (
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-[1.5px] text-[#B77945] font-serif font-bold block">Sweetness Level</span>
                  <div className="grid grid-cols-3 gap-3">
                    {['Standard', 'Half Sweet', 'Unsweetened'].map((sw) => (
                      <button
                        key={sw}
                        type="button"
                        onClick={() => setSelectedSweetness(sw as any)}
                        className={`p-2.5 border text-center text-xs transition-all cursor-pointer rounded-none ${
                          selectedSweetness === sw 
                            ? 'border-[#B77945] bg-[#B77945]/5 text-[#3E2723] dark:text-cream font-bold' 
                            : 'border-gray-200 dark:border-coffee-dark/40 bg-transparent'
                        }`}
                      >
                        {sw}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer with calculated total price & add button */}
            <div className="p-6 border-t border-[#F0E6D2] dark:border-coffee-dark/30 flex items-center justify-between bg-[#F8F4E8] dark:bg-[#1C120C]">
              <div>
                <span className="text-[9px] opacity-60 uppercase font-mono font-bold tracking-wider block">Customized Total</span>
                <div className="text-xl font-bold font-mono text-[#B77945] mt-0.5">
                  ${(customizingProduct.price + getCustomizationPriceModifier(selectedSize, selectedMilk)).toFixed(2)}
                </div>
              </div>
              <button 
                onClick={handleAddToCart}
                className="btn-primary-luxury px-8 py-3.5 text-xs tracking-wider uppercase cursor-pointer"
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. AUTH LOGIN / SIGNUP MODAL */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1C120C] rounded-none shadow-xl p-8 space-y-6 text-left relative border border-[#D4A373]">
            <button 
              onClick={() => setIsAuthOpen(false)}
              className="absolute top-6 right-6 p-1.5 hover:bg-gray-100 dark:hover:bg-coffee-dark text-gray-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-1.5">
              <h3 className="font-serif text-3xl font-extrabold">
                {authMode === 'login' ? 'Welcome Guest' : 'Connoisseur Account'}
              </h3>
              <p className="text-xs opacity-75">Connect with the sensory coffee boutique portal.</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-serif text-[#B77945] uppercase tracking-wider block">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="Enter your name" 
                    className="w-full px-4 py-3 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-bold font-serif text-[#B77945] uppercase tracking-wider block">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={authMode === 'login' ? loginEmail : signupEmail}
                  onChange={(e) => authMode === 'login' ? setLoginEmail(e.target.value) : setSignupEmail(e.target.value)}
                  placeholder="name@luxury.com" 
                  className="w-full px-4 py-3 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold font-serif text-[#B77945] uppercase tracking-wider block">Secure Password</label>
                <input 
                  type="password" 
                  required
                  value={authMode === 'login' ? loginPassword : signupPassword}
                  onChange={(e) => authMode === 'login' ? setLoginPassword(e.target.value) : setSignupPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full px-4 py-3 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                />
              </div>

              <button 
                type="submit"
                className="btn-primary-luxury w-full py-3.5 text-xs tracking-wider uppercase cursor-pointer mt-6"
              >
                {authMode === 'login' ? 'Secure Log In' : 'Register Account'}
              </button>
            </form>

            <div className="text-center pt-2">
              <button 
                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                className="text-[11px] font-serif font-bold text-[#B77945] hover:underline"
              >
                {authMode === 'login' ? "New to Brew Haven? Register here" : "Already a luxury guest? Log in"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. SECURE CHECKOUT & ORDERING PROGRESS MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white dark:bg-[#1C120C] border border-[#D4A373] rounded-none overflow-hidden shadow-xl flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="p-6 border-b border-[#F0E6D2] dark:border-coffee-dark/30 flex items-center justify-between">
              <div className="flex items-center gap-2 text-left">
                <ShieldCheck className="w-4 h-4 text-[#B77945]" />
                <h3 className="font-serif text-base font-bold text-[#3E2723] dark:text-cream uppercase tracking-[1.5px]">Secure Luxury Checkout</h3>
              </div>
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-coffee-dark cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper display */}
            <div className="flex justify-evenly border-b border-[#F0E6D2] dark:border-coffee-dark/20 py-3 bg-[#F8F4E8] dark:bg-coffee-dark/10">
              {['details', 'payment', 'success'].map((s, idx) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-5 h-5 flex items-center justify-center text-[9px] font-bold font-mono ${
                    checkoutStep === s 
                      ? 'bg-[#3E2723] text-white border border-[#D4A373]' 
                      : 'border border-gray-300 dark:border-coffee-dark/30 opacity-60'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${checkoutStep === s ? 'text-coffee-dark dark:text-cream' : 'opacity-60'}`}>
                    {s}
                  </span>
                </div>
              ))}
            </div>

            {/* Form & step rendering */}
            <form onSubmit={handleCheckoutSubmit} className="overflow-y-auto flex-grow p-6 space-y-4">
              
              {checkoutStep === 'details' && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-base font-bold text-[#3E2723] dark:text-cream">Recipient & Delivery Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">Guest Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        placeholder="e.g. Julianne Croft" 
                        className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">Lounge Table or Delivery Address</label>
                      <textarea 
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="e.g. Table 4, Luxury Lounge Room or 419 Cashmere Apts" 
                        rows={2}
                        className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">Contact Phone Number</label>
                      <input 
                        type="text" 
                        required
                        value={shippingPhone}
                        onChange={(e) => setShippingPhone(e.target.value)}
                        placeholder="e.g. +1 (555) 402-9382" 
                        className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 'payment' && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-base font-bold text-[#3E2723] dark:text-cream">Secure Card Payment</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">Credit/Debit Card Number</label>
                      <input 
                        type="text" 
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4111 •••• •••• 9028" 
                        maxLength={19}
                        className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">Expiry Date</label>
                        <input 
                          type="text" 
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY" 
                          maxLength={5}
                          className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-bold font-serif uppercase tracking-widest text-[#B77945] block mb-1">CVV / Code</label>
                        <input 
                          type="password" 
                          required
                          value={cardCVV}
                          onChange={(e) => setCardCVV(e.target.value)}
                          placeholder="•••" 
                          maxLength={4}
                          className="w-full px-4 py-2.5 rounded-none border border-gray-200 dark:border-coffee-dark/40 bg-transparent text-xs focus:outline-none focus:border-[#B77945]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && placedOrderDetails && (
                <div className="py-6 space-y-6 text-center">
                  <div className="w-12 h-12 border border-[#B77945] text-[#B77945] flex items-center justify-center mx-auto bg-white dark:bg-[#1C120C]">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-serif text-xl font-bold text-[#3E2723] dark:text-cream uppercase tracking-[1px]">Order Successfully Secured!</h4>
                    <p className="text-xs opacity-75 max-w-sm mx-auto">
                      Your artisanal brewing ritual has officially commenced. Our master baristas have been dispatched.
                    </p>
                  </div>

                  {/* Receipt */}
                  <div className="max-w-md mx-auto p-5 rounded-none bg-[#F8F4E8] dark:bg-[#251911] border border-dashed border-[#D4A373] text-left space-y-3 font-mono text-[11px] text-[#3E2723] dark:text-cream">
                    <div className="flex justify-between font-bold">
                      <span>BOUTIQUE RECEIPT</span>
                      <span>{placedOrderDetails.id}</span>
                    </div>
                    <hr className="border-dashed border-[#D4A373]/30" />
                    <div className="flex justify-between">
                      <span>Time Processed</span>
                      <span>{placedOrderDetails.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Designated Table/Seat</span>
                      <span>{placedOrderDetails.address}</span>
                    </div>
                    <hr className="border-dashed border-[#D4A373]/30" />
                    <div className="flex justify-between font-extrabold text-[#B77945]">
                      <span>TOTAL SECURED</span>
                      <span>${placedOrderDetails.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={startTrackingOrder}
                    className="btn-primary-luxury w-full py-4 text-xs tracking-wider uppercase cursor-pointer"
                  >
                    Track Sensory Craft Progress
                  </button>
                </div>
              )}

              {/* Step submit footer */}
              {checkoutStep !== 'success' && (
                <div className="pt-4 border-t border-[#F0E6D2] dark:border-coffee-dark/30 flex items-center justify-between">
                  {checkoutStep === 'payment' && (
                    <button 
                      type="button"
                      onClick={() => setCheckoutStep('details')}
                      className="btn-secondary-luxury px-6 py-2 text-[10px] tracking-wider uppercase cursor-pointer dark:bg-transparent dark:text-cream dark:border-cream dark:hover:bg-cream dark:hover:text-[#3E2723]"
                    >
                      Back
                    </button>
                  )}
                  <div className="flex-grow text-right">
                    <button 
                      type="submit"
                      className="btn-primary-luxury px-8 py-3 text-xs tracking-wider uppercase cursor-pointer"
                    >
                      {checkoutStep === 'details' ? 'Proceed to Payment' : 'Complete Secured Order'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* 8. Luxury Footer */}
      <footer className={`border-t transition-colors duration-300 ${theme === 'dark' ? 'bg-[#150C07] border-coffee-dark/20 text-cream-dark' : 'bg-[#EFEAE0] border-gray-300 text-coffee-dark'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold uppercase tracking-[1px]">Brew Haven</h4>
            <p className="text-xs opacity-75 leading-relaxed">
              An award-winning luxury artisanal coffee shop dedicated to pure terroir expressions, micro-lot roasts, and high-society café experiences.
            </p>
          </div>
          <div>
            <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-[#B77945] mb-4">Quick Navigation</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => setActiveTab('home')} className="hover:underline opacity-80 cursor-pointer">Homepage</button></li>
              <li><button onClick={() => setActiveTab('menu')} className="hover:underline opacity-80 cursor-pointer">Featured Menu</button></li>
              <li><button onClick={() => setActiveTab('offers')} className="hover:underline opacity-80 cursor-pointer">Special Offers</button></li>
              <li><button onClick={() => setActiveTab('contact')} className="hover:underline opacity-80 cursor-pointer">Contact & Hours</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-[#B77945] mb-4">Artisanal Values</h5>
            <ul className="space-y-2 text-xs opacity-85">
              <li>• Single Origin Lots</li>
              <li>• Carbon-Neutral Roasting</li>
              <li>• Computerized Brewing Profile</li>
              <li>• Direct Fair-Trade Trade</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-[#B77945] mb-4">Subscribe to Digest</h5>
            <p className="text-xs opacity-75">Receive rare-lot release schedules & pairing tutorials.</p>
            <div className="flex border border-gray-300 dark:border-coffee-dark rounded-none overflow-hidden">
              <input 
                type="email" 
                placeholder="gourmet@haven.com" 
                className="px-4 py-2 text-xs bg-transparent focus:outline-none flex-grow"
              />
              <button className="px-4 py-2 bg-[#B77945] text-white text-xs font-bold font-serif hover:bg-[#3E2723] transition-colors cursor-pointer">
                Secured
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-300 dark:border-coffee-dark/10 py-6 text-center text-xs opacity-60 font-mono uppercase tracking-wider">
          © 2026 Brew Haven Artisanal Boutique. All Rights Reserved. Crafted with pure devotion.
        </div>
      </footer>
    </div>
  );
}
