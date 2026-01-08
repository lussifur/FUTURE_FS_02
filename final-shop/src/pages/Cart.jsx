import { useGlobal } from "../context/GlobalContext";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useGlobal();
  if (cart.length === 0) return <div className="text-center mt-20 text-xl font-bold">Cart Empty</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded-xl border flex items-center justify-between shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <img src={item.image} className="h-16 w-16 object-contain" />
            <div><h3 className="font-bold">{item.title}</h3><p className="text-gray-500">${item.price}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => updateQty(item.id, -1)} className="px-2 border rounded">-</button>
            <span className="font-bold">{item.qty}</span>
            <button onClick={() => updateQty(item.id, 1)} className="px-2 border rounded">+</button>
            <button onClick={() => removeFromCart(item.id)} className="text-red-500 ml-4"><Trash2 size={20}/></button>
          </div>
        </div>
      ))}
      <div className="mt-8 flex justify-between items-center"><span className="text-2xl font-bold">Total: ${total.toFixed(2)}</span><Link to="/checkout" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold">Checkout</Link></div>
    </div>
  );
}