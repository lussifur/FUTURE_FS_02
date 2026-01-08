import { Link } from "react-router-dom";
import { ShoppingCart, Store, User, LogOut, Package } from "lucide-react";
import { useGlobal } from "../context/GlobalContext";

export default function Navbar() {
  const { cartCount, user, logout } = useGlobal();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <Store className="text-blue-600"/> ModernShop
        </Link>
        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              {user.role === "admin" && (
                <Link to="/admin" className="text-red-600 font-bold text-sm bg-red-50 px-3 py-1 rounded-full">Admin</Link>
              )}
              <Link to="/orders"><Package size={20} className="text-gray-600 hover:text-blue-600"/></Link>
              <button onClick={logout}><LogOut size={20} className="text-gray-600 hover:text-red-600"/></button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2 font-bold text-sm text-gray-700 hover:text-blue-600">
              <User size={20}/> Login
            </Link>
          )}
          <Link to="/cart" className="relative">
            <ShoppingCart size={24} className="text-gray-700 hover:text-black"/>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}