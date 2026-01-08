import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  // Hardcoded Backup Data (Ensures the shop ALWAYS loads)
  const sampleProducts = [
    { id: 1, title: "Fjallraven - Foldsack No. 1 Backpack", price: 109.95, image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg", category: "men's clothing" },
    { id: 2, title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3, image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg", category: "men's clothing" },
    { id: 3, title: "Mens Cotton Jacket", price: 55.99, image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg", category: "men's clothing" },
    { id: 4, title: "Mens Casual Slim Fit", price: 15.99, image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg", category: "men's clothing" },
    { id: 5, title: "John Hardy Women's Chain Bracelet", price: 695, image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg", category: "jewelery" },
    { id: 6, title: "Solid Gold Petite Micropave", price: 168, image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg", category: "jewelery" },
    { id: 7, title: "White Gold Plated Princess", price: 9.99, image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg", category: "jewelery" },
    { id: 8, title: "SanDisk SSD PLUS 1TB Internal SSD", price: 109, image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg", category: "electronics" }
  ];

  useEffect(() => {
    // Try to fetch, but use backup if it takes too long
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("API Failed, using backup data");
        setProducts(sampleProducts);
        setLoading(false);
      });
      
      // Safety Switch: Force loading to stop after 1 second no matter what
      setTimeout(() => {
        if (products.length === 0) {
            setProducts(sampleProducts);
            setLoading(false);
        }
      }, 1000);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      return existing
        ? prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...prev, { ...product, qty: 1 }];
    });
    toast.success("Added to cart");
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  
  const updateQty = (id, amt) => {
    setCart((prev) => prev.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + amt) } : item));
  };

  const placeOrder = (details) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      items: cart,
      total: cart.reduce((acc, i) => acc + i.price * i.qty, 0),
      details
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
  };

  const login = (email, pass) => {
    if (email === "admin@shop.com" && pass === "admin123") {
      setUser({ name: "Admin", email, role: "admin" });
      return true;
    }
    setUser({ name: "User", email, role: "user" });
    return true;
  };

  const logout = () => setUser(null);
  const addProduct = (p) => { setProducts([p, ...products]); toast.success("Product Added"); };
  const deleteProduct = (id) => { setProducts(products.filter(p => p.id !== id)); toast.success("Product Deleted"); };
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <GlobalContext.Provider value={{
      products, loading, addProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateQty, total, cartCount,
      user, login, logout, placeOrder, orders
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);