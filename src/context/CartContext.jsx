import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load cart from Firestore when user logs in
  useEffect(() => {
    const fetchCart = async () => {
      if (user) {
        try {
          const docRef = doc(db, 'carts', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setCartItems(docSnap.data().items || []);
          } else {
            setCartItems([]);
          }
        } catch (error) {
          console.error("Error fetching cart", error);
        }
      } else {
        setCartItems([]); // Clear cart on logout
      }
      setLoading(false);
    };

    fetchCart();
  }, [user]);

  // Sync cart to Firestore whenever it changes
  const syncCartToDb = async (newCart) => {
    if (user) {
      try {
        await setDoc(doc(db, 'carts', user.uid), {
          items: newCart,
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error("Error syncing cart", error);
      }
    }
  };

  const addToCart = (product, size) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size);
      let newCart;
      if (existing) {
        newCart = prev.map(item => 
          item.id === product.id && item.size === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        newCart = [...prev, { ...product, size, quantity: 1 }];
      }
      syncCartToDb(newCart);
      return newCart;
    });
  };

  const removeFromCart = (productId, size) => {
    setCartItems(prev => {
      const newCart = prev.filter(item => !(item.id === productId && item.size === size));
      syncCartToDb(newCart);
      return newCart;
    });
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => {
      const newCart = prev.map(item => 
        item.id === productId && item.size === size 
          ? { ...item, quantity } 
          : item
      );
      syncCartToDb(newCart);
      return newCart;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    syncCartToDb([]);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, loading }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
