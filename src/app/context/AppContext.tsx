import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, museums, products, tourGuides } from '../data/mockData';

interface CartItem {
  id: string;
  type: 'ticket' | 'guide' | 'merchandise';
  name: string;
  price: number;
  quantity: number;
  details?: any;
}

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  cart: CartItem[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load user and cart from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('memora_user');
    const savedCart = localStorage.getItem('memora_cart');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('memora_cart', JSON.stringify(cart));
  }, [cart]);

  const login = async (email: string, password: string) => {
    // Mock login - in production, this would call an API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockUser: User = {
      id: 'u' + Date.now(),
      email,
      name: email.split('@')[0],
      phone: '+62 812-3456-7890',
      role: email.includes('admin') ? 'admin' : 'user'
    };
    
    setUser(mockUser);
    localStorage.setItem('memora_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('memora_user');
  };

  const register = async (data: any) => {
    // Mock registration
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newUser: User = {
      id: 'u' + Date.now(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: 'user'
    };
    
    setUser(newUser);
    localStorage.setItem('memora_user', JSON.stringify(newUser));
  };

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        cartItem => cartItem.id === item.id && cartItem.type === item.type
      );
      
      if (existingIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += item.quantity;
        return newCart;
      }
      
      return [...prevCart, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        cart,
        login,
        logout,
        register,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
