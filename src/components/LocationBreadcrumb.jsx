import { Link, useLocation } from "react-router-dom";

export default function LocationBreadcrumb() {
  const location = useLocation();

  return (
    <div className="bg-white rounded-lg shadow-md">
      <ul className="flex border p-2 gap-6 text-xl text-[#2E4053] items-center">
        <Link
          to={"home"}
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md transition-all duration-300 ${
            location.pathname === "/home" && "bg-[#b572d6] text-white"
          }`}>
          🏠 Home
        </Link>
        <span className="text-gray-400 text-2xl">›</span>
        <Link
          to={"products"}
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md transition-all duration-300 ${
            location.pathname === "/products" && "bg-[#b572d6] text-white"
          }`}>
          📦 Products
        </Link>
        <span className="text-gray-400 text-2xl">›</span>
        <Link
          to={"about"}
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md transition-all duration-300 ${
            location.pathname === "/about" && "bg-[#b572d6] text-white"
          }`}>
          ℹ️ About
        </Link>
        <span className="text-gray-400 text-2xl">›</span>
        <Link
          to={"faq"}
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md transition-all duration-300 ${
            location.pathname === "/faq" && "bg-[#b572d6] text-white"
          }`}>
          ❓ FAQ
        </Link>
      </ul>
    </div>
  );
}