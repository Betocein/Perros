import { Outlet, Link } from "react-router-dom";

export default function Products() {
  return (
    <div className="bg-gradient-to-r from-orange-400 to-red-500 p-8 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-4">📦 Products Page</h1>
      <p className="text-lg mb-4">Browse our amazing products!</p>
      <div className="flex gap-4 mb-6">
        <Link to="/products/1" className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
          View Product 1
        </Link>
        <Link to="/products/2" className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
          View Product 2
        </Link>
      </div>
      <Outlet />
    </div>
  );
}