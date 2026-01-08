import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";

export default function Home() {
  const { products, addToCart, loading } = useGlobal();
  const [filtered, setFiltered] = useState([]);
  const [activeCat, setActiveCat] = useState("all");
  const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"];

  useEffect(() => setFiltered(products), [products]);

  const filter = (cat) => {
    setActiveCat(cat);
    setFiltered(cat === "all" ? products : products.filter(p => p.category === cat));
  };

  if (loading) return <div className="text-center mt-20 font-bold text-xl">Loading Products...</div>;

  return (
    <div>
      <div className="flex overflow-x-auto pb-4 gap-3 mb-8 justify-center">
        {categories.map(cat => (
          <button key={cat} onClick={() => filter(cat)} className={`px-4 py-2 rounded-full capitalize border ${activeCat === cat ? "bg-black text-white" : "bg-white text-gray-600"}`}>{cat}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition border">
            <Link to={`/product/${p.id}`}><div className="h-48 mb-4 flex justify-center"><img src={p.image} className="h-full object-contain" /></div></Link>
            <h3 className="font-bold truncate mb-2">{p.title}</h3>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">${p.price}</span>
              <button onClick={() => addToCart(p)} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}