import { useParams } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart } = useGlobal();
  const product = products.find(p => p.id == id);
  if (!product) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-10 rounded-xl shadow border">
      <div className="flex justify-center"><img src={product.image} className="max-h-96 object-contain" /></div>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="text-gray-500">{product.description}</p>
        <div className="text-3xl font-bold">${product.price}</div>
        <button onClick={() => addToCart(product)} className="bg-black text-white px-8 py-3 rounded font-bold">Add to Cart</button>
      </div>
    </div>
  );
}