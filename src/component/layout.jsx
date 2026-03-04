import React from "react";

export default function Layout() {
  const candidates = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://images.unsplash.com/photo-1502767089025-6572583495b4",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
  ];

  return (
    <div className="bg-blue-50 py-16 overflow-hidden">
      <h2 className="text-3xl font-bold text-center text-[#1E3A8A] mb-10">
        Meet Our Candidates
      </h2>

      <div className="relative w-full overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          {/* First Set */}
          {candidates.map((img, index) => (
            <div
              key={index}
              className="w-48 h-48 mx-4 rounded-2xl overflow-hidden shrink-0"
            >
              <img
                src={img}
                alt="candidate"
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Duplicate Set for Smooth Loop */}
          {candidates.map((img, index) => (
            <div
              key={`dup-${index}`}
              className="w-48 h-48 mx-4 rounded-2xl overflow-hidden shrink-0"
            >
              <img
                src={img}
                alt="candidate"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Animation Style */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-scroll {
            animation: scroll 25s linear infinite;
          }
        `}
      </style>
    </div>
  );
}