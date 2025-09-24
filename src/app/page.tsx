"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-blue-600 mb-6">
        Explore the World 🌍
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Join us on breathtaking adventures across mountains, oceans, and hidden gems.
        Life is short — lets travel and create memories that last forever.
      </p>

      
      <div className="relative w-full -between-3xl h-80 mx-auto rounded-2xl overflow-hidden shadow-lg border border-blue-300">
        <img
          src="travel.jpg"
          alt="Adventure Travel"
          
          className="w-Full h-Full"
        />
      </div>

    
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          Start Exploring
        </button>
        <button className="border border-blue-600 px-8 py-3 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition">
          View Destinations
        </button>
      </div>
    </section>
  );
};

export default HomePage;
