import { useState } from "react";
import AttributeBreadcrumb from "../components/AttributeBreadcrumb";

export default function AttributeProducts() {
  const [sizeFilter, setSizeFilter] = useState(null);
  const [colorFilter, setColorFilter] = useState(null);

  const dogsArray = [
    {
      size: "S",
      color: "white",
      image: "https://images.dog.ceo/breeds/poodle-toy/n02113624_1016.jpg",
      name: "Gigi",
      age: 1,
    },
    {
      size: "M",
      color: "white",
      image: "https://images.dog.ceo/breeds/samoyed/20190717122740.jpg",
      name: "Tom",
      age: 2,
    },
    {
      size: "L",
      color: "white",
      image: "https://images.dog.ceo/breeds/malamute/n02110063_1240.jpg",
      name: "Jake",
      age: 3,
    },
    {
      size: "S",
      color: "black",
      image: "https://images.dog.ceo/breeds/schnauzer-miniature/n02097047_2240.jpg",
      name: "Hill",
      age: 1,
    },
    {
      size: "M",
      color: "black",
      image: "https://images.dog.ceo/breeds/rottweiler/n02106550_10678.jpg",
      name: "Jack",
      age: 2,
    },
    {
      size: "L",
      color: "black",
      image: "https://images.dog.ceo/breeds/newfoundland/n02111277_1100.jpg",
      name: "Jones",
      age: 3,
    },
    {
      size: "S",
      color: "brown",
      image: "https://images.dog.ceo/breeds/chihuahua/n02085620_10074.jpg",
      name: "Herbert",
      age: 1,
    },
    {
      size: "M",
      color: "brown",
      image: "https://images.dog.ceo/breeds/vizsla/n02100583_1103.jpg",
      name: "Coco",
      age: 2,
    },
    {
      size: "L",
      color: "brown",
      image: "https://images.dog.ceo/breeds/bernese-mountain/n02107683_2879.jpg",
      name: "Benny",
      age: 3,
    },
  ];

  const filteredDogs = dogsArray.filter((dog) => {
    if (sizeFilter && dog.size !== sizeFilter) return false;
    if (colorFilter && dog.color !== colorFilter) return false;
    return true;
  });

  return (
    <div className="flex flex-col items-center p-2 bg-[#EDBB99] min-h-screen">
      <h1 className="p-4 text-3xl font-bold">Adopt Page 🐕</h1>
      <AttributeBreadcrumb sizeFilter={sizeFilter} colorFilter={colorFilter} />
      
      <main>
        <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredDogs.map((dog) => (
            <div key={dog.name} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="w-[225px] h-[225px] rounded-md overflow-hidden">
                <img 
                  className="w-full h-full object-cover" 
                  src={dog.image} 
                  alt={dog.name}
                  onError={(e) => {
                    e.target.src = "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg";
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 p-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Name:</span>
                  <p className="text-center text-white bg-orange-900 rounded-md p-1.5 min-w-14 text-sm">
                    {dog.name}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold">Size:</span>
                  <p className="text-center text-white bg-blue-900 rounded-md p-1.5 min-w-14 text-sm">
                    {dog.size}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold">Color:</span>
                  <p className="text-center text-white bg-green-900 rounded-md p-1.5 min-w-14 text-sm capitalize">
                    {dog.color}
                  </p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold">Age:</span>
                  <p className="text-center text-white bg-purple-900 rounded-md p-1.5 min-w-14 text-sm">
                    {`${dog.age} year${dog.age > 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-0 left-0 p-1 translate-y-[110%] bg-white rounded-lg shadow-lg p-4 w-full">
            <h2 className="mb-2 text-xl font-bold">Filter by</h2>
            <div className="flex items-center mb-4 flex-wrap gap-4">
              <h3 className="w-12 font-bold">Size:</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setSizeFilter(null)}
                  className={`p-2 text-center rounded-md min-w-14 transition-all duration-300 ${
                    sizeFilter === null
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  All
                </button>
                <button
                  onClick={() => setSizeFilter("S")}
                  className={`p-2 text-center rounded-md min-w-14 transition-all duration-300 ${
                    sizeFilter === "S"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  S
                </button>
                <button
                  onClick={() => setSizeFilter("M")}
                  className={`p-2 text-center rounded-md min-w-14 transition-all duration-300 ${
                    sizeFilter === "M"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  M
                </button>
                <button
                  onClick={() => setSizeFilter("L")}
                  className={`p-2 text-center rounded-md min-w-14 transition-all duration-300 ${
                    sizeFilter === "L"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  L
                </button>
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-4">
              <h3 className="w-12 font-bold">Color:</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setColorFilter(null)}
                  className={`p-2 text-center rounded-md min-w-14 capitalize transition-all duration-300 ${
                    colorFilter === null
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  All
                </button>
                <button
                  onClick={() => setColorFilter("white")}
                  className={`p-2 text-center rounded-md min-w-14 capitalize transition-all duration-300 ${
                    colorFilter === "white"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  White
                </button>
                <button
                  onClick={() => setColorFilter("brown")}
                  className={`p-2 text-center rounded-md min-w-14 capitalize transition-all duration-300 ${
                    colorFilter === "brown"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  Brown
                </button>
                <button
                  onClick={() => setColorFilter("black")}
                  className={`p-2 text-center rounded-md min-w-14 capitalize transition-all duration-300 ${
                    colorFilter === "black"
                      ? "bg-orange-900 text-white"
                      : "bg-white text-black hover:bg-gray-200"
                  }`}>
                  Black
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}