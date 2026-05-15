import { Outlet } from "react-router-dom";
import LocationBreadcrumb from "../components/LocationBreadcrumb";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="flex flex-col items-center gap-8 p-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-[#2E4053] mt-10 mb-4">
            My Breadcrumb Component 🍞
          </h1>
          <p className="text-gray-600">Navigate through the pages using the breadcrumb trail</p>
        </div>
        <LocationBreadcrumb />
        <div className="w-full max-w-4xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}