/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera,
  Image as ImageIcon,
  RefreshCw,
  Search, 
  MapPin, 
  Bell, 
  Bolt, 
  Sparkles, 
  ChevronRight, 
  Plus, 
  ShoppingCart, 
  Home, 
  LayoutGrid, 
  User, 
  ArrowRight,
  Mic,
  Send,
  X,
  Clock,
  Package2,
  Star,
  Timer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'landing' | 'auth' | 'location' | 'home' | 'talk-and-find' | 'scan-and-search' | 'ai-entry' | 'checkout' | 'order-tracking' | 'product-detail' | 'account' | 'categories' | 'search-results';

interface Message {
  role: 'user' | 'model';
  content: string;
  items?: Product[];
}

interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  image: string;
  discount?: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// --- Mock Data ---
const CATEGORIES: Category[] = [
  { id: '1', name: 'Fruits & Veg', icon: 'nutrition', color: 'bg-instora-green/10' },
  { id: '2', name: 'Dairy & Eggs', icon: 'egg', color: 'bg-instora-amber/10' },
  { id: '3', name: 'Frozen', icon: 'icecream', color: 'bg-blue-100' },
  { id: '4', name: 'Bakery', icon: 'bakery_dining', color: 'bg-red-100' },
  { id: '5', name: 'Snacks', icon: 'restaurant', color: 'bg-slate-200' },
  { id: '6', name: 'Drinks', icon: 'coffee', color: 'bg-indigo-100' },
  { id: '7', name: 'Cleaning', icon: 'soap', color: 'bg-emerald-100' },
  { id: '8', name: 'Pet Care', icon: 'pets', color: 'bg-orange-100' },
];

const FLASH_DEALS: Product[] = [
  { id: 'p1', name: 'Gala Apples (4-Pack)', weight: '400g', price: 4.50, originalPrice: 6.45, discount: '-30%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_-kGctXEzCHCPhY0jYh1AUG7qHDUMfukfdQuZTihoO81Ngkx8k9hhpZB7g_0XM4iTSopZRHln_iKEfFvxi5LFhzvB3QdBNR9sOk5TFk2MsZc7hrk59IwU9UGvNWBEhrzrh4uzi7SGkHlVZ66m4wnxTJIpmQF4x0Ap2nAw2z7iNNRGSGc6C2vQaVABKBSYIuS95V3kzlvpPTGGRuQfRyZ55D9oz4KA8O82hRuqUkwlj20qh_jj7oxCVJru72H6KdhIdQCRDzAzlgQG' },
  { id: 'p2', name: 'Whole Farm Milk 1L', weight: '1L', price: 2.10, originalPrice: 2.50, discount: '-15%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe_auw0YHOb6bO0_dOmUQe2Iqun0s1oGitze2fCP-LwfVbIoEKTxOCGR_Xg7nnGu49cauFzHAfRWUsCAA-wTW__9mP0RTAvpVNVb5mR2VToQxJ6e6cJAqQVoc1hlwGaikD6FRgZNPdujyIiGBHv3fOzFnYIAzmSQGn_gkedQs26O8gBc0SWnXG1GyBU3fXuOYccVHFUCYQdaTPCaR6B9p74sy8G5W5fojBQSSdf6ZMYFHrP2hnSEpMOwDLKLCYWvyZH_r3GIHiKFXt' },
  { id: 'p3', name: 'Artisan Sea Salt', weight: '200g', price: 3.00, originalPrice: 6.00, discount: '-50%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxw9O4fqBUsXDqARJtsr-2VoG43c9YyITWpWiJk6YXi18CfcS0UFrINYsMpfw0fpxapdqUp9BHFYk3DfgM2PzKTtnVkhbNzeMq6NQDlVt4Kvysc9ID3fhMpOmpq4Zlru_stYmPcS8kbUlw6zZLh0p_W4WvWefpZF1Wn_HY-84tgzxcKTwkIpj_bqhYXFcmwIJdA4A-hzJdvsQd1oG5ZYMLteEAqL1crG_T5-crXN6aC6vYBanWWi_XOrxH1gs8eOIGqZOX2BLiy9EL' },
];

const AI_RECOMMENDATIONS: Product[] = [
  { id: 'ai1', name: 'Nutri Soya Chunks', weight: '500g', price: 4.50, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbao3SiXGFUGRO1RxM1dslrUZPERTYmcMwvPjfaUkSKF1MK7znepiTb2uwPMfX5cgEz8PwWUG6UPMMUSwtcyKB0pta9DExy8l9PLDmg_C9qnlYNpIBF8JuAsRPxV5pzVMwsHoUIzdKm_UkBTWGtn_A2eJ1M-BqXo5b5a2J8GfuLgLp7Vz8EJKEpaGznZ6IO84IsBEry8tyHrNcSdHB1iigAteHqnMiaMFNQsgTnU3cxO99jW10SlMVIqzXPP4aLm6QxDnvtsoQdgM6' },
  { id: 'ai2', name: 'Organic Paneer', weight: '200g', price: 3.20, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_magTnIWaIBXxNALCRCUUohXGC5wBXznTGPM50MRPqsOoEbgpQsAcxeRzGZFCuTXKc6TXJ4F0cCZb7fLxS4OKQCddgdCm1rjlcUSs5PXoekVVUKajdDhXiI-k5eOus4XmmcoZlvk5LabDmkwPlRuZ95Kih3w99HM2weoPC-0ilXOkA-4872lJTGVOROrdhLEo1EMHljVZOrIOSTeDznmsgg2qZoMZR-ihovP8znRqLas6LC-HFvVjSsU7eXgbfWt3tfnwmoxzlmy_' },
];

// --- Components ---
interface ProductCardProps {
  product: Product;
  onAdd: (p: Product) => void;
  onClick?: (p: Product) => void;
  key?: string | number;
}

const ProductCard = ({ product, onAdd, onClick }: ProductCardProps) => (
  <div 
    onClick={() => onClick?.(product)}
    className="min-w-[160px] bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col relative cursor-pointer"
  >
    {product.discount && (
      <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
        {product.discount}
      </div>
    )}
    <div className="w-full aspect-square bg-slate-50 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
      <img src={product.image} alt={product.name} className="w-full h-full object-contain hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
    </div>
    <h4 className="font-semibold text-sm text-slate-800 line-clamp-2 min-h-[40px]">{product.name}</h4>
    <p className="text-xs text-slate-400 mt-1">{product.weight}</p>
    <div className="mt-3 flex items-center justify-between">
      <div>
        <span className="font-bold text-slate-900">${product.price.toFixed(2)}</span>
        {product.originalPrice && (
          <span className="text-[10px] text-slate-400 line-through ml-1">${product.originalPrice.toFixed(2)}</span>
        )}
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onAdd(product); }}
        className="w-8 h-8 rounded-full bg-instora-green text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
      >
        <Plus size={18} />
      </button>
    </div>
  </div>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<Product[] | null>(null);
  const [orderInfo, setOrderInfo] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hi Aryan! I'm InstaBuddy. Tell me what you're cooking today or what you need, and I'll find the best groceries for you!" }
  ]);
  const [chatInput, setChatInput] = useState('');

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query) return;
    
    // Simulate search API
    setCurrentScreen('search-results');
    setSearchResults(FLASH_DEALS.filter(p => p.name.toLowerCase().includes(query.toLowerCase())));
  };

  const handlePlaceOrder = async () => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, total: cartTotal + 2.0 }) // + delivery
      });
      const data = await response.json();
      setOrderInfo(data);
      setCurrentScreen('order-tracking');
      setCart([]);
    } catch (e) {
      console.error(e);
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg: Message = { role: 'user', content: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/ai/talk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: chatInput,
          history: messages.map(m => ({ role: m.role, parts: [{ text: m.content }] }))
        })
      });
      const data = await response.json();
      
      const modelMsg: Message = { 
        role: 'model', 
        content: data.reply,
        items: data.reply.toLowerCase().includes('apple') ? [FLASH_DEALS[0]] : 
               data.reply.toLowerCase().includes('milk') ? [FLASH_DEALS[1]] : AI_RECOMMENDATIONS
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  // --- Screens ---

  const AIEntryModal = () => (
    <div className="fixed inset-0 bg-slate-900/40 glass-blur z-[70] flex items-end justify-center">
       <motion.div 
         initial={{ y: '100%' }}
         animate={{ y: 0 }}
         className="w-full max-w-xl bg-white rounded-t-[32px] p-8 pb-12 shadow-2xl"
       >
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">AI Workflow</h2>
          <p className="text-slate-500 font-medium mb-8">Choose your preferred discovery modality.</p>
          
          <div className="grid grid-cols-2 gap-4">
             <button 
               onClick={() => setCurrentScreen('scan-and-search')}
               className="flex flex-col items-center gap-4 p-6 rounded-3xl border-2 border-slate-100 hover:border-instora-green hover:bg-instora-green/5 transition-all group"
             >
                <div className="w-16 h-16 rounded-2xl bg-instora-green/10 flex items-center justify-center text-instora-green group-hover:scale-110 transition-transform">
                   <Camera size={32} />
                </div>
                <div className="text-center">
                   <p className="font-bold text-slate-800">Scan & Search</p>
                   <p className="text-[10px] text-slate-400 mt-1">Point & Discover items</p>
                </div>
             </button>

             <button 
               onClick={() => setCurrentScreen('talk-and-find')}
               className="flex flex-col items-center gap-4 p-6 rounded-3xl border-2 border-slate-100 hover:border-instora-amber hover:bg-instora-amber/5 transition-all group"
             >
                <div className="w-16 h-16 rounded-2xl bg-instora-amber/10 flex items-center justify-center text-instora-amber group-hover:scale-110 transition-transform">
                   <Sparkles size={32} fill="currentColor" />
                </div>
                <div className="text-center">
                   <p className="font-bold text-slate-800">Talk & Find</p>
                   <p className="text-[10px] text-slate-400 mt-1">Describe what you need</p>
                </div>
             </button>
          </div>

          <button 
            onClick={() => setCurrentScreen('home')}
            className="w-full mt-8 py-4 text-slate-400 font-bold hover:text-slate-600 transition-colors"
          >
            Cancel
          </button>
       </motion.div>
    </div>
  );

  const ScanAndSearchScreen = () => {
    const handleScan = async () => {
      setIsScanning(true);
      try {
        const response = await fetch('/api/ai/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHEQL6LhFkXUcGeVpxgdy1l7uEE2ylG1SpmY-OserkwxIu0RajzDCa2eiuHHZ-_7jSXNQK4VB5sB89MTk8qCz9pZArlC_h1oJiKCC2Vlxn5qirxQfUDEVwfvAT1hKfRI3q9_5QF-Iab0U-IACR23hF6S7kBlwNROvNGP0YQv3NTlXWo47wZxxLPQTqQky53UqW1vLGXE1OYkwCOLJH18W7B6T4dA8H6M4RUT-B5rrvqbKR3gIpc5Qjaro-uZNrG9hVJLxELMckrtcW" 
          })
        });
        const data = await response.json();
        setScanResult(data.matches);
      } catch (e) {
        console.error(e);
        setScanResult(AI_RECOMMENDATIONS);
      } finally {
        setIsScanning(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-slate-900 z-[80] flex flex-col">
        {/* Viewfinder Header */}
        <div className="absolute top-0 left-0 w-full z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black/40 to-transparent">
          <button onClick={() => { setCurrentScreen('home'); setScanResult(null); }} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <X size={20} />
          </button>
          <div className="bg-instora-amber text-amber-900 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <Sparkles size={14} fill="currentColor" />
            AI Scanner
          </div>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <RefreshCw size={20} />
          </button>
        </div>

        {/* The "Camera" Viewport */}
        <div className="flex-1 relative flex items-center justify-center">
           {!scanResult ? (
             <div className="w-full h-full relative overflow-hidden bg-slate-800">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHEQL6LhFkXUcGeVpxgdy1l7uEE2ylG1SpmY-OserkwxIu0RajzDCa2eiuHHZ-_7jSXNQK4VB5sB89MTk8qCz9pZArlC_h1oJiKCC2Vlxn5qirxQfUDEVwfvAT1hKfRI3q9_5QF-Iab0U-IACR23hF6S7kBlwNROvNGP0YQv3NTlXWo47wZxxLPQTqQky53UqW1vLGXE1OYkwCOLJH18W7B6T4dA8H6M4RUT-B5rrvqbKR3gIpc5Qjaro-uZNrG9hVJLxELMckrtcW" alt="Scene" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                
                {/* Scanning Frame */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="w-full aspect-square border-2 border-white/40 rounded-[32px] relative">
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-instora-amber -mt-1 -ml-1 rounded-tl-xl"></div>
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-instora-amber -mt-1 -mr-1 rounded-tr-xl"></div>
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-instora-amber -mb-1 -ml-1 rounded-bl-xl"></div>
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-instora-amber -mb-1 -mr-1 rounded-br-xl"></div>
                      
                      {isScanning && (
                        <motion.div 
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute left-0 w-full h-0.5 bg-instora-amber shadow-[0_0_15px_#fea619]"
                        />
                      )}
                   </div>
                </div>

                <div className="absolute bottom-20 w-full text-center text-white px-12">
                   <p className="text-sm font-bold opacity-80 mb-8">Point at any item, recipe or ingredient</p>
                   <div className="flex justify-center items-center gap-12">
                      <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                         <ImageIcon size={24} />
                      </button>
                      <button 
                        onClick={handleScan}
                        className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1"
                      >
                         <div className="w-full h-full bg-white border-2 border-slate-900 rounded-full"></div>
                      </button>
                      <div className="w-12"></div>
                   </div>
                </div>
             </div>
           ) : (
             <motion.div 
               initial={{ opacity: 0, y: 100 }}
               animate={{ opacity: 1, y: 0 }}
               className="w-full h-full bg-instora-surface p-6 flex flex-col"
             >
                <div className="mt-20 mb-8 flex items-center gap-4">
                   <div className="w-20 h-20 rounded-2xl bg-white p-2 shadow-md">
                      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHEQL6LhFkXUcGeVpxgdy1l7uEE2ylG1SpmY-OserkwxIu0RajzDCa2eiuHHZ-_7jSXNQK4VB5sB89MTk8qCz9pZArlC_h1oJiKCC2Vlxn5qirxQfUDEVwfvAT1hKfRI3q9_5QF-Iab0U-IACR23hF6S7kBlwNROvNGP0YQv3NTlXWo47wZxxLPQTqQky53UqW1vLGXE1OYkwCOLJH18W7B6T4dA8H6M4RUT-B5rrvqbKR3gIpc5Qjaro-uZNrG9hVJLxELMckrtcW" alt="Scan preview" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                   </div>
                   <div>
                      <h2 className="text-2xl font-black text-slate-900 leading-none">Matching products</h2>
                      <p className="text-sm text-slate-500 font-medium mt-1">Found based on your scan</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   {scanResult.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} onClick={(p) => { setSelectedProduct(p); setCurrentScreen('product-detail'); }} />)}
                </div>

                <button 
                  onClick={() => setScanResult(null)}
                  className="mt-12 w-full py-4 bg-slate-100 rounded-2xl text-slate-600 font-bold flex items-center justify-center gap-2"
                >
                   <Camera size={20} />
                   Scan Again
                </button>
             </motion.div>
           )}
        </div>
      </div>
    );
  };

  const LandingScreen = () => (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center overflow-hidden" 
         style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB9mFBItZK8HAPzfPkx5RtGF1aVkPBvlRa-MsKTAC8wfVSbeyf6yzSFUrsbllI8TnLI3m_K96WaAotG6yh586Wa_dx2_yni6RYpYKtP-5OfGoEzyPEJ0KRtZi5XjREi5fuHCEM_HQf227Iu_pP9wd5OZtOkx044_3fG3oOa8tNFTNPnbBmQmk7jZYq55xYjbfwoYbBRFMMWWZWJJ1YsIiOYeZaVDg1FSvAi-Zfk-pXe1fX-oqLzf32RH62fGkEErIsly3sTpOt81BQa')" }}>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-instora-surface/90"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md px-6 flex flex-col items-center text-center"
      >
        <div className="animate-float bg-instora-amber text-on-secondary-container px-4 py-2 rounded-full mb-8 flex items-center gap-2 shadow-lg">
          <Bolt size={20} fill="currentColor" />
          <span className="font-bold text-xs uppercase tracking-wider">10-minute delivery</span>
        </div>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-instora-green rounded-2xl flex items-center justify-center text-white shadow-lg">
             <Plus size={32} />
          </div>
          <h1 className="text-5xl font-black text-slate-900 italic tracking-tighter">Instora</h1>
        </div>
        
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2 leading-tight">Your City. Your Store.</h2>
        <p className="text-lg text-slate-600 font-medium mb-12">Delivered in Minutes.</p>

        {/* Feature Cards Peek */}
        <div className="w-full flex gap-4 overflow-x-auto no-scrollbar snap-x mb-20 pb-4">
          <div className="snap-center min-w-[280px] bg-white/80 glass-blur p-6 rounded-2xl shadow-xl flex flex-col items-start gap-3">
             <div className="w-12 h-12 rounded-full bg-instora-light-green/20 flex items-center justify-center text-instora-green">
                <Timer size={28} />
             </div>
             <h3 className="text-xl font-bold">10-min Delivery</h3>
             <p className="text-sm text-slate-500 text-left">Lightning fast logistics from the nearest local dark-store to your door.</p>
          </div>
          <div className="snap-center min-w-[280px] bg-white/80 glass-blur p-6 rounded-2xl shadow-xl flex flex-col items-start gap-3">
             <div className="w-12 h-12 rounded-full bg-instora-amber/20 flex items-center justify-center text-instora-amber">
                <Sparkles size={28} />
             </div>
             <h3 className="text-xl font-bold">AI Smart Search</h3>
             <p className="text-sm text-slate-500 text-left">Find exactly what you need with intuitive, voice-ready smart recommendations.</p>
          </div>
        </div>

        {/* Sticky Interaction Zone */}
        <div className="w-full max-w-md space-y-4">
           <div className="flex justify-between items-center px-4">
              <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1 text-instora-green">
                    <Package2 size={16} />
                    <span className="font-bold text-xs">5 Lakh+</span>
                 </div>
                 <span className="text-[10px] text-slate-400 uppercase tracking-widest">Orders</span>
              </div>
              <div className="w-px h-6 bg-slate-200"></div>
              <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1 text-instora-amber">
                    <Star size={16} fill="currentColor" />
                    <span className="font-bold text-xs">4.8 Rating</span>
                 </div>
                 <span className="text-[10px] text-slate-400 uppercase tracking-widest">Reviews</span>
              </div>
              <div className="w-px h-6 bg-slate-200"></div>
              <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1 text-blue-500">
                    <ShoppingCart size={16} />
                    <span className="font-bold text-xs">5,000+</span>
                 </div>
                 <span className="text-[10px] text-slate-400 uppercase tracking-widest">Products</span>
              </div>
           </div>

           <button 
             onClick={() => setCurrentScreen('auth')}
             className="w-full bg-instora-light-green hover:bg-instora-green text-white font-bold text-xl py-5 rounded-2xl shadow-2xl shadow-instora-light-green/30 transition-all active:scale-95 flex items-center justify-center gap-3 group"
           >
             Get Started
             <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
           </button>
           <button className="text-slate-500 text-sm font-medium">Already have an account? <span className="text-instora-green font-bold">Login</span></button>
        </div>
      </motion.div>
    </div>
  );

  const AuthScreen = () => {
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [phone, setPhone] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

    const handleOtpChange = (index: number, value: string) => {
      if (value.length === 1 && index < 5) {
        otpRefs[index + 1].current?.focus();
      }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace' && !e.currentTarget.value && index > 0) {
        otpRefs[index - 1].current?.focus();
      }
    };

    const handleSendOtp = async () => {
      setIsLoading(true);
      try {
        await fetch('/api/auth/request-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone })
        });
        setStep('otp');
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-white z-[120] flex flex-col p-8">
        <button onClick={() => setCurrentScreen('landing')} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-12">
          <X size={20} />
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1"
        >
          {step === 'phone' ? (
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter">Enter Phone</h2>
              <p className="text-slate-500 font-medium">We'll send a 6-digit OTP to verify your number.</p>
              
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl ring-1 ring-slate-100 focus-within:ring-2 focus-within:ring-instora-green/20">
                <span className="font-bold text-slate-400">+91</span>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit number" 
                  className="flex-1 bg-transparent border-none focus:ring-0 font-bold text-lg"
                />
              </div>

              <button 
                onClick={handleSendOtp}
                disabled={phone.length < 10 || isLoading}
                className="w-full bg-instora-green text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-instora-green/20 disabled:opacity-50 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {isLoading && <RefreshCw size={20} className="animate-spin" />}
                Send OTP
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter">Verification</h2>
              <p className="text-slate-500 font-medium">Sent to <span className="text-slate-900 font-bold">+91 {phone}</span></p>
              
              <div className="flex justify-between gap-2">
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <input 
                    key={i}
                    ref={otpRefs[i]}
                    type="text" 
                    maxLength={1}
                    className="w-12 h-14 bg-slate-100 text-center font-black text-xl rounded-xl ring-1 ring-slate-200 focus:ring-2 focus:ring-instora-green/20"
                    autoFocus={i === 0}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                  />
                ))}
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
                <p className="text-xs text-amber-800 font-bold text-center italic">Demo Mode: Use 123456 as your OTP</p>
              </div>

              <button 
                onClick={() => setCurrentScreen('location')}
                className="w-full bg-instora-green text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-instora-green/20 transition-all active:scale-95"
              >
                Verify & Continue
              </button>
              
              <div className="text-center">
                 <button className="text-slate-400 text-sm font-bold">Resend OTP in 54s</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    );
  };

  const LocationScreen = () => (
    <div className="fixed inset-0 bg-white z-[130] flex flex-col p-8">
      <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter mb-4">Where to?</h2>
      <p className="text-slate-500 font-medium mb-12">Enable GPS for 10-minute delivery precision.</p>
      
      <div className="space-y-6">
        <button 
          onClick={() => setCurrentScreen('home')}
          className="w-full flex items-center gap-4 p-6 bg-instora-green/5 border-2 border-instora-green rounded-[32px] group active:scale-95 transition-all text-left"
        >
          <div className="w-12 h-12 rounded-full bg-instora-green text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <MapPin size={24} />
          </div>
          <div>
            <p className="font-black text-slate-900">Current Location</p>
            <p className="text-xs text-instora-green font-bold">GPS: Bandra West, Mumbai</p>
          </div>
        </button>

        <div className="relative">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Type your address manually..." 
            className="w-full p-6 pl-14 bg-slate-50 border-none rounded-[32px] ring-1 ring-slate-100 focus:ring-2 focus:ring-instora-green/20 font-medium"
          />
        </div>

        <div className="pt-12">
           <h4 className="font-black text-slate-400 uppercase tracking-widest text-[10px] mb-4">Saved Locations</h4>
           <div className="flex gap-4 overflow-x-auto no-scrollbar">
              <button onClick={() => setCurrentScreen('home')} className="flex items-center gap-3 bg-slate-50 p-4 rounded-3xl border border-slate-100 shrink-0">
                 <Home size={18} className="text-slate-400" />
                 <span className="font-bold text-sm">Home</span>
              </button>
              <button onClick={() => setCurrentScreen('home')} className="flex items-center gap-3 bg-slate-50 p-4 rounded-3xl border border-slate-100 shrink-0">
                 <Clock size={18} className="text-slate-400" />
                 <span className="font-bold text-sm">Recent Store</span>
              </button>
           </div>
        </div>
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="pb-40">
      {/* Top Bar */}
      <header className="bg-white sticky top-0 z-40 w-full flex justify-between items-center px-4 h-16 shadow-sm">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setCurrentScreen('account')}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-instora-light-green shrink-0 cursor-pointer"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYgK5n-nndFX8qvs7yfN1dX7k8wzr72d2WIOOAx4hFTsZinvcAgiyGjYwo9CzZoW98a9j58a7otgTPYpNhFQHmiAJxX_7psloXtoA_365QpKDZ3UpqYmxPHH3lZmSFG-3HIxydjjJv0asUp4AbgnsvCsZ5Fair12A8ioiv49VYujOBNdK53Xo-4WvBUIx2UE-3Kb96HUvh-V-3Lbz8FqNCUsV2HBayMb9ZCPO_-7kGBI60Pv2uLX29TxpyjIHRgZOTeTeDnnlbIr84" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <div 
              onClick={() => setCurrentScreen('location')}
              className="flex items-center gap-1 cursor-pointer"
            >
              <span className="font-bold text-sm text-slate-900">Work • 5th Ave</span>
              <ChevronRight size={14} className="rotate-90 text-instora-green" />
            </div>
            <div className="flex items-center gap-1">
              <div className="bg-instora-amber/20 px-1.5 py-0.5 rounded text-[10px] font-black text-amber-700 flex items-center gap-0.5">
                <Bolt size={10} fill="currentColor" />
                11 MINS
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              // Add a simple notification toggle or toast logic here
              alert("No new notifications");
            }}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          >
            <Bell size={20} className="text-instora-green" />
          </button>
          <span className="font-black text-2xl text-instora-green italic">Instora</span>
        </div>
      </header>

      {/* Search & AI Banner */}
      <section className="px-4 pt-4 space-y-4">
        <div 
          className="relative"
        >
          <input 
            type="text" 
            placeholder="Search for groceries, snacks..." 
            className="w-full h-12 bg-white rounded-xl border-none shadow-md px-12 focus:ring-2 focus:ring-instora-green/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
          />
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <button 
            onClick={() => setCurrentScreen('ai-entry')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-instora-amber"
          >
            <Sparkles size={20} className="fill-current" />
          </button>
        </div>

        <button 
          onClick={() => setCurrentScreen('ai-entry')}
          className="w-full bg-instora-amber flex items-center justify-between p-4 rounded-2xl shadow-lg active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="bg-white/30 p-2 rounded-xl">
               <Sparkles size={24} className="text-amber-900 fill-current" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest opacity-60">New Intelligence</p>
              <p className="text-xl font-bold text-amber-900">Try AI Search</p>
            </div>
          </div>
          <ChevronRight size={24} className="text-amber-900" />
        </button>
      </section>

      {/* Hero Carousel */}
      <section className="mt-6 px-4">
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x">
          <div className="min-w-full h-44 rounded-2xl relative overflow-hidden snap-center bg-emerald-50 flex items-center p-6 bg-gradient-to-br from-emerald-100/50 to-emerald-200/50">
            <div className="z-10 w-2/3">
              <h2 className="text-3xl font-black text-instora-green leading-none">Fresh Organics</h2>
              <p className="text-slate-600 font-medium mt-1">Up to 40% OFF today</p>
              <button 
                onClick={() => setCurrentScreen('categories')}
                className="mt-4 bg-instora-green text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-instora-light-green transition-colors"
              >
                Shop Now
              </button>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu8nHJMkKKgNeVUXRiKOMESFsSb7-gm2WERcFfpPndVDIw67jzmNxHiREfYMLdyzD1R5jGtrA-Un0gcq3xhDAfEoMWTswC5t2K-1l3sOGV1Eisz7pcluoG0EquQ0q9Q5d0SgG9C142ssEN1vG_8sjCmKJG3EAIDeDoQCkN0QrFcpN8Baft2JxMJqOwjtVdcFAYxj6GHf7bln6nbowOXZ4FczouQb4-R8WJzYSmdjVo5X2m7qKTqk2M0XYJV_JhapeN3fVeRnT-CpZP" 
              alt="Fresh Organics" 
              className="absolute -right-4 -bottom-4 w-48 h-48 object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="flex justify-center gap-1.5 mt-4">
          <div className="w-6 h-1.5 bg-instora-green rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
        </div>
      </section>

      {/* Shop Categories */}
      <section className="mt-8 px-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-slate-800">Shop Categories</h3>
          <button onClick={() => setCurrentScreen('categories')} className="text-instora-green font-bold text-sm">View All</button>
        </div>
        <div className="grid grid-cols-4 gap-y-6 gap-x-3">
          {CATEGORIES.map(cat => (
            <div key={cat.id} onClick={() => setCurrentScreen('categories')} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center transition-transform group-active:scale-90 border border-slate-50`}>
                <span className="material-symbols-outlined text-instora-green text-3xl font-light opacity-80">{cat.icon}</span>
              </div>
              <span className="font-bold text-[11px] text-slate-500 text-center leading-tight whitespace-nowrap">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section className="mt-10">
        <div className="px-4 flex justify-between items-end mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Flash Deals</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-red-500 font-bold text-xs">Ends in</span>
              <div className="flex gap-1">
                <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-[10px] font-black">04</span>
                <span className="text-red-500 font-bold">:</span>
                <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-[10px] font-black">12</span>
                <span className="text-red-500 font-bold">:</span>
                <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-[10px] font-black">59</span>
              </div>
            </div>
          </div>
          <button className="text-instora-green font-bold text-sm">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x px-4 pb-4">
          {FLASH_DEALS.map(product => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} onClick={(p) => { setSelectedProduct(p); setCurrentScreen('product-detail'); }} />
          ))}
        </div>
      </section>

      {/* Floating Cart Summary */}
      {cart.length > 0 && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-md z-40">
          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="bg-slate-900 text-white flex items-center justify-between p-4 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingCart size={24} className="text-instora-light-green" />
                <span className="absolute -top-2 -right-2 bg-instora-green text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-black">{totalItems}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm">View Cart</span>
                <span className="text-[10px] opacity-60 font-medium">{totalItems} Items • ${cartTotal.toFixed(2)} Total</span>
              </div>
            </div>
            <button 
              onClick={() => setCurrentScreen('checkout')}
              className="bg-instora-green text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 active:scale-95 transition-transform"
            >
              Proceed
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      )}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-8 bg-white/95 glass-blur border-t border-slate-100 rounded-t-3xl">
        <button 
          onClick={() => setCurrentScreen('home')}
          className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-colors ${currentScreen === 'home' ? 'bg-slate-50' : ''}`}
        >
          <Home size={24} className={currentScreen === 'home' ? 'text-instora-green' : 'text-slate-400'} fill={currentScreen === 'home' ? 'currentColor' : 'none'} />
          <span className={`text-[10px] font-bold mt-1 ${currentScreen === 'home' ? 'text-instora-green' : 'text-slate-400'}`}>Home</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('categories')}
          className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-colors ${currentScreen === 'categories' ? 'bg-slate-50' : ''}`}
        >
          <LayoutGrid size={24} className={currentScreen === 'categories' ? 'text-instora-green' : 'text-slate-400'} />
          <span className={`text-[10px] font-bold mt-1 ${currentScreen === 'categories' ? 'text-instora-green' : 'text-slate-400'}`}>Categories</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('ai-entry')}
          className="flex flex-col items-center justify-center -mt-8"
        >
           <div className="w-14 h-14 bg-instora-amber rounded-3xl flex items-center justify-center shadow-xl border-4 border-white transform rotate-3 active:scale-90 transition-transform">
              <Sparkles size={28} className="text-amber-900" fill="currentColor" />
           </div>
           <span className="text-[10px] font-black mt-2 text-instora-amber uppercase tracking-tighter">AI Search</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('checkout')}
          className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-colors ${currentScreen === 'checkout' ? 'bg-slate-50' : ''}`}
        >
          <ShoppingCart size={24} className={currentScreen === 'checkout' ? 'text-instora-green' : 'text-slate-400'} />
          <span className={`text-[10px] font-bold mt-1 ${currentScreen === 'checkout' ? 'text-instora-green' : 'text-slate-400'}`}>Cart</span>
        </button>
        <button 
          onClick={() => setCurrentScreen('account')}
          className={`flex flex-col items-center justify-center p-2 rounded-2xl transition-colors ${currentScreen === 'account' ? 'bg-slate-50' : ''}`}
        >
          <User size={24} className={currentScreen === 'account' ? 'text-instora-green' : 'text-slate-400'} fill={currentScreen === 'account' ? 'currentColor' : 'none'} />
          <span className={`text-[10px] font-bold mt-1 ${currentScreen === 'account' ? 'text-instora-green' : 'text-slate-400'}`}>Account</span>
        </button>
      </nav>
    </div>
  );

  const TalkAndFindScreen = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, [messages]);

    return (
      <div className="fixed inset-0 bg-white flex flex-col z-[140]">
         <header className="flex items-center justify-between px-6 py-5 bg-white border-b border-slate-100">
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 rounded-2xl bg-instora-amber/10 flex items-center justify-center text-instora-amber shadow-sm">
                  <Sparkles size={24} fill="currentColor" />
               </div>
               <div>
                  <h2 className="text-xl font-black text-slate-900 leading-none tracking-tight">InstaBuddy</h2>
                  <p className="text-[11px] font-bold text-instora-amber uppercase tracking-widest mt-1">AI Assistant</p>
               </div>
            </div>
            <button onClick={() => setCurrentScreen('home')} className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-50 text-slate-400">
               <X size={20} />
            </button>
         </header>

         <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 space-y-8 no-scrollbar bg-slate-50/30">
            {messages.map((msg, i) => (
               <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`flex gap-3 items-start max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                     {msg.role === 'model' && (
                        <div className="w-8 h-8 rounded-xl bg-instora-amber/10 flex-shrink-0 flex items-center justify-center mt-1 text-instora-amber">
                           <Sparkles size={16} fill="currentColor" />
                        </div>
                     )}
                     <div className="space-y-4 flex-1">
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`px-5 py-3 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-instora-green text-white rounded-tr-none' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'}`}
                        >
                           <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
                        </motion.div>
                        
                        {msg.items && (
                           <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                              {msg.items.map(p => (
                                 <div key={p.id} className="min-w-[140px] w-36">
                                    <ProductCard product={p} onAdd={addToCart} onClick={(p) => { setSelectedProduct(p); setCurrentScreen('product-detail'); }} />
                                 </div>
                              ))}
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            ))}
            {isTyping && (
               <div className="flex items-center gap-3 ml-11 text-slate-400">
                  <div className="flex gap-1">
                     <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-instora-amber rounded-full" />
                     <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-instora-amber rounded-full" />
                     <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-instora-amber rounded-full" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">InstaBuddy is thinking...</span>
               </div>
            )}
         </div>

         <div className="px-6 pt-4 pb-12 bg-white border-t border-slate-100">
            <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-4 py-3 shadow-inner">
               <input 
                 type="text" 
                 value={chatInput}
                 onChange={(e) => setChatInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                 placeholder="Search recipes, ingredients..."
                 className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium text-slate-700 h-10"
               />
               <button 
                 onClick={sendChatMessage}
                 className="w-10 h-10 rounded-xl bg-instora-green text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
               >
                  <Send size={20} />
               </button>
            </div>
         </div>
      </div>
    );
  };

  const CheckoutScreen = () => (
    <div className="fixed inset-0 bg-white z-[90] flex flex-col p-6 overflow-y-auto pb-40">
       <header className="flex items-center gap-4 mb-8">
          <button onClick={() => setCurrentScreen('home')} className="p-2 bg-slate-100 rounded-full">
             <X size={20} />
          </button>
          <h2 className="text-xl font-black">Checkout</h2>
       </header>

       <div className="space-y-6">
          {/* Cart Items */}
          <div className="bg-slate-50 p-4 rounded-2xl space-y-4">
             {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                   <div className="w-16 h-16 bg-white rounded-xl overflow-hidden shrink-0 border border-slate-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                   </div>
                   <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">${item.price.toFixed(2)}</p>
                   </div>
                   <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-full border border-slate-100">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-instora-green font-black">-</button>
                      <span className="text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-instora-green font-black">+</button>
                   </div>
                </div>
             ))}
          </div>

          {/* Delivery Slot */}
          <div className="space-y-3">
             <h3 className="font-bold text-slate-900">Delivery Slot</h3>
             <div className="grid grid-cols-2 gap-3">
                <button className="p-4 border-2 border-instora-green bg-instora-green/5 rounded-2xl text-left">
                   <p className="font-bold text-sm">Express</p>
                   <p className="text-[10px] text-instora-green font-bold">11 Mins</p>
                </button>
                <button className="p-4 border-2 border-slate-100 rounded-2xl text-left opacity-60">
                   <p className="font-bold text-sm">Scheduled</p>
                   <p className="text-[10px] text-slate-400 font-bold">Today, 6-7 PM</p>
                </button>
             </div>
          </div>

          {/* Order Summary */}
          <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
             <div className="flex justify-between text-sm">
                <span className="text-slate-500">Item Total</span>
                <span className="font-bold">${cartTotal.toFixed(2)}</span>
             </div>
             <div className="flex justify-between text-sm">
                <span className="text-slate-500">Delivery Fee</span>
                <span className="font-bold">$2.00</span>
             </div>
             <div className="w-full h-px bg-slate-200"></div>
             <div className="flex justify-between text-lg">
                <span className="font-black">To Pay</span>
                <span className="font-black">${(cartTotal + 2.0).toFixed(2)}</span>
             </div>
          </div>

          {/* Payment Method */}
          <div className="bg-emerald-50 p-4 rounded-2xl flex items-center justify-between border border-emerald-100">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                   <Bolt size={20} className="text-instora-amber" fill="currentColor" />
                </div>
                <div>
                   <p className="font-bold text-sm">Instora Wallet</p>
                   <p className="text-[10px] text-emerald-600 font-bold">Balance: $50.00</p>
                </div>
             </div>
             <ChevronRight size={20} className="text-emerald-300" />
          </div>
       </div>

       <div className="mt-8">
          <button 
            onClick={handlePlaceOrder}
            className="w-full bg-instora-green text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-instora-green/20 active:scale-95 transition-transform"
          >
             Pay & Place Order
          </button>
       </div>
    </div>
  );

  const SearchResultsScreen = () => (
    <div className="min-h-screen bg-instora-surface pb-40">
       <header className="bg-white px-6 py-6 sticky top-0 z-30 shadow-sm flex items-center gap-4">
          <button onClick={() => setCurrentScreen('home')} className="p-2 -ml-2">
             <ArrowRight className="rotate-180" size={20} />
          </button>
          <div className="flex-1 bg-slate-50 rounded-xl px-4 py-2 flex items-center gap-3">
             <Search size={18} className="text-slate-400" />
             <input 
               type="text" 
               value={searchQuery}
               onChange={(e) => handleSearch(e.target.value)}
               className="bg-transparent border-none focus:ring-0 w-full font-bold text-sm"
               placeholder="Search..."
             />
          </div>
       </header>

       <div className="p-6">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-black text-slate-900 italic tracking-tighter text-xl">Results for "{searchQuery}"</h3>
             <span className="text-xs font-bold text-slate-400">{searchResults.length} Products</span>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
               {searchResults.map(p => (
                  <ProductCard key={p.id} product={p} onAdd={addToCart} onClick={(p) => { setSelectedProduct(p); setCurrentScreen('product-detail'); }} />
               ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-6">
               <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                  <Search size={48} />
               </div>
               <div>
                  <p className="font-black text-slate-900">No matching items found</p>
                  <p className="text-xs text-slate-400 mt-1 font-medium px-12">We couldn't find exactly what you typed. Try using InstaBuddy AI for better results!</p>
               </div>
               <button 
                 onClick={() => setCurrentScreen('talk-and-find')}
                 className="bg-instora-amber text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-instora-amber/20"
               >
                  Ask InstaBuddy AI
               </button>
            </div>
          )}
       </div>
    </div>
  );
  const OrderTrackingScreen = () => {
    const [status, setStatus] = useState<'packed' | 'arriving' | 'delivered'>('packed');

    useEffect(() => {
      const timer = setTimeout(() => setStatus('delivered'), 10000); // Fast forward for demo
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="fixed inset-0 bg-white z-[100] flex flex-col">
        <div className="h-2/3 bg-slate-200 relative overflow-hidden">
            {/* Simulated Map */}
            <div className="absolute inset-0 bg-slate-50" style={{ backgroundImage: 'radial-gradient(circle, #006c49 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.1 }}></div>
            <motion.div 
              animate={status === 'delivered' ? { x: 0, y: 0 } : { x: [0, 40, 80], y: [0, 20, 10] }}
              transition={{ duration: 10, repeat: status === 'delivered' ? 0 : Infinity }}
              className="absolute top-1/2 left-1/2 -ml-4 -mt-4 text-instora-green"
            >
              <MapPin size={40} fill="currentColor" />
            </motion.div>
        </div>

        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="flex-1 bg-white rounded-t-[40px] -mt-10 p-8 shadow-2xl relative z-10 space-y-6"
        >
            <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-4"></div>
            
            <div className="flex justify-between items-start">
              <div>
                  <h3 className="text-2xl font-black text-slate-900 leading-none">
                    {status === 'delivered' ? 'Delivered!' : 'Arriving in'}
                  </h3>
                  <p className="text-5xl font-black text-instora-green mt-2 tracking-tighter">
                    {status === 'delivered' ? '00 MINS' : '09 MINS'}
                  </p>
              </div>
              <div className={`px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-widest ${status === 'delivered' ? 'bg-instora-green text-white' : 'bg-instora-amber/10 text-instora-amber'}`}>
                  {status}
              </div>
            </div>

            {status !== 'delivered' && (
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ width: '40%' }}
                  className="h-full bg-instora-green"
                />
              </div>
            )}

            {status === 'delivered' ? (
              <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
                 <h4 className="font-bold text-slate-900 text-center">How was your delivery?</h4>
                 <div className="flex justify-center gap-3">
                    {[1,2,3,4,5].map(star => (
                      <button key={star} className="text-slate-300 hover:text-instora-amber transition-colors">
                        <Star size={32} fill="currentColor" />
                      </button>
                    ))}
                 </div>
                 <button 
                  onClick={() => setCurrentScreen('home')}
                  className="w-full bg-instora-green text-white py-4 rounded-2xl font-bold shadow-lg mt-4"
                >
                  Confirm & Rate
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl">
                <div className="w-12 h-12 bg-instora-light-green rounded-full flex items-center justify-center text-white shadow-md">
                    <User size={24} />
                </div>
                <div className="flex-1">
                    <p className="font-bold text-sm">Ravi Kumar</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Your delivery partner</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-instora-green">
                    <Bell size={20} />
                </button>
              </div>
            )}

            <button 
              onClick={() => setCurrentScreen('home')}
              className="w-full py-4 text-slate-400 font-bold hover:text-instora-green transition-colors"
            >
              Back to Home
            </button>
        </motion.div>
      </div>
    );
  };

  const ProductDetailScreen = () => {
    if (!selectedProduct) return null;
    const inCart = cart.find(i => i.id === selectedProduct.id);

    return (
      <div className="fixed inset-0 bg-slate-900/40 glass-blur z-[110] flex items-end justify-center">
        <motion.div 
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          className="w-full max-w-xl bg-white rounded-t-[40px] p-8 pb-12 shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar relative"
        >
          <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>
          
          <button 
            onClick={() => setCurrentScreen('home')}
            className="absolute top-8 right-8 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400"
          >
            <X size={20} />
          </button>

          <div className="aspect-square bg-slate-50 rounded-[32px] mb-8 flex items-center justify-center overflow-hidden">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-4/5 h-4/5 object-contain" referrerPolicy="no-referrer" />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
               <div>
                  <h2 className="text-3xl font-black text-slate-900 leading-tight">{selectedProduct.name}</h2>
                  <p className="text-slate-400 font-bold mt-1 uppercase tracking-widest text-xs">{selectedProduct.weight} • Pure Organic</p>
               </div>
               <div className="text-right">
                  <p className="text-3xl font-black text-instora-green">${selectedProduct.price.toFixed(2)}</p>
                  {selectedProduct.originalPrice && <p className="text-sm text-slate-300 line-through font-bold">${selectedProduct.originalPrice.toFixed(2)}</p>}
               </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl space-y-4">
               <h3 className="font-bold text-slate-800">Nutritional Information</h3>
               <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Energy</p>
                     <p className="font-black text-slate-800">42 Kcal</p>
                  </div>
                  <div className="text-center">
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Protien</p>
                     <p className="font-black text-slate-800">0.4g</p>
                  </div>
                  <div className="text-center">
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Fat</p>
                     <p className="font-black text-slate-800">0.2g</p>
                  </div>
                  <div className="text-center">
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Carbs</p>
                     <p className="font-black text-slate-800">10.1g</p>
                  </div>
               </div>
            </div>

            <p className="text-slate-500 font-medium leading-relaxed">
               Handpicked directly from regional orchards. Our Instora-certified farmers ensure zero pesticide use and sustainable harvesting practices.
            </p>

            <div className="pt-6">
              {!inCart ? (
                <button 
                  onClick={() => addToCart(selectedProduct)}
                  className="w-full bg-instora-green text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-instora-green/20 active:scale-95 transition-transform flex items-center justify-center gap-3"
                >
                  <Plus size={24} />
                  Add to Cart
                </button>
              ) : (
                <div className="flex items-center gap-4 bg-slate-900 p-4 rounded-2xl">
                   <button onClick={() => updateQuantity(inCart.id, -1)} className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white"><Plus size={24} className="rotate-45" /></button>
                   <span className="flex-1 text-center text-white font-black text-xl">{inCart.quantity}</span>
                   <button onClick={() => updateQuantity(inCart.id, 1)} className="w-12 h-12 rounded-xl bg-instora-green flex items-center justify-center text-white"><Plus size={24} /></button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  const AccountScreen = () => (
    <div className="min-h-screen bg-white pb-40 px-6 pt-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-black italic text-slate-900 tracking-tighter">Account</h2>
        <button className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
          <Bell size={24} />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-10">
        <div className="w-20 h-20 rounded-3xl overflow-hidden border-4 border-emerald-50 shadow-lg">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYgK5n-nndFX8qvs7yfN1dX7k8wzr72d2WIOOAx4hFTsZinvcAgiyGjYwo9CzZoW98a9j58a7otgTPYpNhFQHmiAJxX_7psloXtoA_365QpKDZ3UpqYmxPHH3lZmSFG-3HIxydjjJv0asUp4AbgnsvCsZ5Fair12A8ioiv49VYujOBNdK53Xo-4WvBUIx2UE-3Kb96HUvh-V-3Lbz8FqNCUsV2HBayMb9ZCPO_-7kGBI60Pv2uLX29TxpyjIHRgZOTeTeDnnlbIr84" 
            alt="User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-black text-slate-900 leading-none">Aryan Sharma</h3>
          <p className="text-slate-400 font-bold text-xs mt-1 uppercase tracking-widest">+91 94251 00000</p>
        </div>
        <button className="text-instora-green font-black text-xs uppercase tracking-widest">Edit</button>
      </div>

      {/* Wallet & Rewards */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100 flex flex-col gap-2">
          <div className="bg-white p-2 rounded-xl w-fit text-instora-green shadow-sm">
            <Bolt size={20} fill="currentColor" />
          </div>
          <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest opacity-60">Instora Balance</p>
          <p className="text-2xl font-black text-slate-900">$542.80</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-[32px] border border-amber-100 flex flex-col gap-2">
          <div className="bg-white p-2 rounded-xl w-fit text-instora-amber shadow-sm">
            <Sparkles size={20} fill="currentColor" />
          </div>
          <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest opacity-60">Loyalty Points</p>
          <p className="text-2xl font-black text-slate-900">1,250</p>
        </div>
      </div>

      {/* Menu Options */}
      <div className="space-y-4">
        {[
          { icon: <Clock />, label: 'Order History', sub: 'View all past orders' },
          { icon: <MapPin />, label: 'Saved Addresses', sub: 'Home, Work and others' },
          { icon: <ShoppingCart />, label: 'Saved Payments', sub: 'Cards, UPI and Wallets' },
          { icon: <Bolt />, label: 'Instora Pass', sub: 'Free delivery & more' },
          { icon: <Bell />, label: 'Notifications', sub: 'Configure alerts' },
          { icon: <User />, label: 'Customer Support', sub: '24x7 help for you' },
        ].map((item, idx) => (
          <button key={idx} className="w-full flex items-center gap-4 p-5 bg-slate-50 rounded-3xl hover:bg-slate-100 transition-colors group">
            <div className="text-slate-400 group-hover:text-instora-green transition-colors">
              {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-slate-900 text-sm">{item.label}</p>
              <p className="text-[10px] text-slate-400 font-medium">{item.sub}</p>
            </div>
            <ChevronRight size={20} className="text-slate-200" />
          </button>
        ))}
      </div>

      <button className="w-full mt-12 py-5 text-red-500 font-black uppercase tracking-widest text-xs border-2 border-red-50 border-dashed rounded-3xl hover:bg-red-50 transition-colors">
        Logout Account
      </button>
    </div>
  );

  const CategoriesScreen = () => (
    <div className="min-h-screen bg-instora-surface pb-40">
      <header className="bg-white px-6 py-8 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black italic text-slate-900 tracking-tighter">Categories</h2>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">Shop by Department</p>
        </div>
        <button onClick={() => setCurrentScreen('home')} className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
          <X size={20} />
        </button>
      </header>

      <div className="p-6 grid grid-cols-2 gap-4">
        {CATEGORIES.map(cat => (
          <motion.div 
            key={cat.id}
            whileTap={{ scale: 0.95 }}
            className={`p-6 rounded-[32px] ${cat.color} border border-white/50 flex flex-col gap-4 relative overflow-hidden group cursor-pointer`}
          >
            <div className="bg-white/80 backdrop-blur-sm w-12 h-12 rounded-2xl flex items-center justify-center text-instora-green shadow-sm group-hover:scale-110 transition-transform">
               <span className="material-symbols-outlined text-3xl font-light">{cat.icon}</span>
            </div>
            <div>
               <p className="font-black text-slate-900 text-lg leading-tight">{cat.name}</p>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">50+ Items</p>
            </div>
            <ArrowRight size={20} className="absolute bottom-6 right-6 text-slate-300" />
          </motion.div>
        ))}
      </div>

      <div className="px-6 space-y-4 pb-12">
         <h3 className="font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">Special curation</h3>
         <div className="bg-indigo-600 rounded-[32px] p-6 text-white relative overflow-hidden flex items-center justify-between">
            <div className="relative z-10 w-2/3">
               <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Limited Edition</p>
               <h4 className="text-2xl font-black italic mt-1">Festive Treats</h4>
               <p className="text-sm font-medium mt-1 opacity-80">Up to 30% off on all sweets & hampers.</p>
            </div>
            <Sparkles size={64} className="absolute -right-4 -bottom-4 opacity-20 rotate-12" fill="currentColor" />
         </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans">
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <motion.div key="landing" exit={{ opacity: 0 }}>
            <LandingScreen />
          </motion.div>
        )}
        {currentScreen === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HomeScreen />
          </motion.div>
        )}
        {currentScreen === 'auth' && (
          <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <AuthScreen />
          </motion.div>
        )}
        {currentScreen === 'location' && (
          <motion.div key="location" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <LocationScreen />
          </motion.div>
        )}
        {currentScreen === 'account' && (
          <motion.div key="account" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <AccountScreen />
          </motion.div>
        )}
        {currentScreen === 'categories' && (
          <motion.div key="categories" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
             <CategoriesScreen />
          </motion.div>
        )}
      </AnimatePresence>
      
      {currentScreen === 'talk-and-find' && (
        <TalkAndFindScreen />
      )}

      {currentScreen === 'ai-entry' && (
        <AIEntryModal />
      )}

      {currentScreen === 'scan-and-search' && (
        <ScanAndSearchScreen />
      )}

      {currentScreen === 'search-results' && (
        <SearchResultsScreen />
      )}

      {currentScreen === 'checkout' && (
        <CheckoutScreen />
      )}

      {currentScreen === 'order-tracking' && (
        <OrderTrackingScreen />
      )}

      {currentScreen === 'product-detail' && (
        <ProductDetailScreen />
      )}

      {/* Global CSS for material icons */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0" />
    </div>
  );
}
