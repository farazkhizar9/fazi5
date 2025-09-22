"use client";
import React from "react";

const bags = [
  { id: 1, name: "Leather Handbag", price: "$120", img: "/ggg.jpeg" },
  { id: 2, name: "Travel Backpack", price: "$80", img: "/jjj.jpeg" },
  { id: 3, name: "Office Laptop Bag", price: "$100", img: "/kkk.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-yellow-200 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Welcome to Bags Store
      </h1>

      {/* Bags Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {bags.map((bag) => (
          <div
            key={bag.id}
            className="bg-black rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={bag.img}
              alt={bag.name}
              className="w-40 h-40 mx-auto mb-4 rounded"
            />
            <h2 className="text-lg font-bold">{bag.name}</h2>
            <p className="text-blue-600">{bag.price}</p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
