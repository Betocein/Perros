import { useParams } from "react-router-dom";

export default function SingleProduct() {
  const { productId } = useParams();
  
  const products = {
    1: { name: "Premium Dog Food", price: "$29.99", description: "High-quality nutritious food" },
    2: { name: "Dog Toy Bundle", price: "$19.99", description: "Fun toys for your pet" }
  };
  
  const product = products[productId] || { name: "Unknown Product", price: "N/A", description: "Product not found" };

  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-md text-gray-800">
      <h2 className="text-2xl font-bold mb-3">🔍 {product.name}</h2>
      <p className="text-xl text-orange-600 font-bold mb-2">{product.price}</p>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-sm text-gray-400 mt-4">Product ID: {productId}</p>
    </div>
  );
}