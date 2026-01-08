import { useState } from "react";
import { useGlobal } from "../context/GlobalContext";
import { Trash2 } from "lucide-react";

export default function Admin() {
  const { products, deleteProduct, addProduct } = useGlobal();
  const [form, setForm] = useState({ title: "", price: "", category: "electronics", image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg" });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-xl shadow border mb-8">
        <h2 className="text-xl font-bold mb-4">Add Product</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input placeholder="Title" className="border p-2 rounded" onChange={e => setForm({...form, title: e.target.value})} />
          <input placeholder="Price" type="number" className="border p-2 rounded" onChange={e => setForm({...form, price: e.target.value})} />
          <button onClick={() => addProduct({...form, id: Date.now(), price: Number(form.price)})} className="bg-green-600 text-white rounded font-bold">Add</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(p => (
          <div key={p.id} className="flex justify-between items-center bg-white p-4 rounded shadow border">
            <span className="font-bold truncate w-2/3">{p.title}</span>
            <button onClick={() => deleteProduct(p.id)} className="text-red-500"><Trash2/></button>
          </div>
        ))}
      </div>
    </div>
  );
}