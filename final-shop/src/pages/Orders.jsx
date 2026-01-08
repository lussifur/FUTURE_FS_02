import { useGlobal } from "../context/GlobalContext";
export default function Orders() {
  const { orders } = useGlobal();
  if (orders.length === 0) return <div className="text-center mt-20 font-bold">No Orders Yet</div>;
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">Order History</h1>
      {orders.map((order) => (
        <div key={order.id} className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex justify-between font-bold border-b pb-2 mb-2"><span>Order #{order.id}</span><span>${order.total.toFixed(2)}</span></div>
          {order.items.map(item => <div key={item.id} className="text-sm flex justify-between"><span>{item.qty}x {item.title}</span><span>${(item.price * item.qty).toFixed(2)}</span></div>)}
        </div>
      ))}
    </div>
  );
}