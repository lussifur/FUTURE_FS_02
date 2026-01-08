import { useState } from "react";
import { useGlobal } from "../context/GlobalContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
  const { total, placeOrder, cart } = useGlobal();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "" });

  if (cart.length === 0) return <div className="text-center mt-20">Cart is Empty</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    placeOrder(form);
    toast.success("Order Placed!");
    navigate("/orders");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow border">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>
      <div className="text-xl font-bold mb-6 text-right">Total: ${total.toFixed(2)}</div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Name" className="w-full border p-3 rounded" onChange={e => setForm({...form, name: e.target.value})} />
        <input required placeholder="Email" className="w-full border p-3 rounded" onChange={e => setForm({...form, email: e.target.value})} />
        <textarea required placeholder="Address" className="w-full border p-3 rounded" onChange={e => setForm({...form, address: e.target.value})} />
        <button className="w-full bg-black text-white py-3 rounded font-bold">Pay Now</button>
      </form>
    </div>
  );
}