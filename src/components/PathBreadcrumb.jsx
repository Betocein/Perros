import { Link, useLocation } from "react-router-dom";

export default function PathBreadcrumb() {
  const location = useLocation();

  return (
    <div className="bg-white rounded-lg shadow-md">
      <ul className="flex border p-2 gap-6 text-xl text-[#2E4053] items-center flex-wrap">
        <Link
          to={"home"}
          className={`cursor-pointer hover:bg-[#E8DAEF] hover:text-black p-4 rounded-md transition-all duration-300 ${
            location.pathname === "/home" && "bg-[#b572d6] text-white"
          }`}>
          🏠 Home
        </Link>
        
        {location.pathname.includes("/products") && (
          <>
            <span className="text-gray-400 text-2xl">›</span>
            <Link
              to={"products"}
              className={`hover:text-black cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md transition-all duration-300 ${
                location.pathname === "/products" && "bg-[#b572d6] text-white"
              } ${
                location.pathname.includes("/products/") && "bg-[#E8DAEF] text-black"
              }`}>
              📦 Products
            </Link>
          </>
        )}
        
        {location.pathname.includes("/products/") && (
          <>
            <span className="text-gray-400 text-2xl">›</span>
            <Link
              to={location.pathname}
              className="cursor-pointer bg-[#b572d6] text-white p-4 rounded-md">
              🔍 Product Details
            </Link>
          </>
        )}
      </ul>
    </div>
  );
}