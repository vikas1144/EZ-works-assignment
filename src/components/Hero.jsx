import React from "react";

export default function Hero(){
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
            Assignment for EZ Works
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Join EZ as a Frontend Intern — work with global teams and learn modern frontend practices while building the future of AI interactions.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all duration-200 font-semibold shadow-lg hover:shadow-blue-200">
              Apply Now
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transform hover:-translate-y-0.5 transition-all duration-200 font-semibold">
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="w-full aspect-square bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-2xl shadow-2xl flex items-center justify-center p-8 border border-white/50 backdrop-blur-sm">
            <span className="text-gray-400 text-lg">Illustration / image (place from Figma)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
