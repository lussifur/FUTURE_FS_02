import { useState } from "react";
import { useGlobal } from "../context/GlobalContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useGlobal();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, pass)) { toast.success("Welcome!"); navigate("/"); } 
    else { toast.error("Invalid Credentials"); }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-xl shadow border">
      <h2 className="text-2xl font-bold mb-2">Login</h2>
      <p className="text-sm text-gray-500 mb-6">Admin: admin@shop.com / admin123</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Email" className="w-full border p-3 rounded" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full border p-3 rounded" onChange={e => setPass(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-3 rounded font-bold">Login</button>
      </form>
    </div>
  );
}