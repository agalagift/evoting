import React from "react";

const data = [
  {
    category: "Presidential Candidates",
    bg: "bg-blue-50",
    candidates: [
      { name: "Emmanuel Adeyemi", image: "https://images.unsplash.com/photo-1675383094481-3e2088da943b" },
      { name: "Jane Gabriel", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
      { name: "Michael Brown", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
      { name: "Sarah Johnson", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2" },
      { name: "David Wilson", image: "https://images.unsplash.com/photo-1502767089025-6572583495b4" },
    ],
  },
  {
    category: "Vice Presidential Candidates",
    bg: "bg-white-50",
    candidates: [
      { name: "Grace Taylor", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" },
      { name: "Daniel Clark", image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12" },
      { name: "Olivia Martinez", image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7" },
      { name: "James Anderson", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7" },
      { name: "Emily White", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce" },
    ],
  },
  {
    category: "Financial Secretary",
    bg: "bg-blue-50",
    candidates: [
      { name: "Samuel Lee", image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce" },
      { name: "Sophia Harris", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1" },
      { name: "William Young", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
      { name: "Ayomide Kingsley", image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c" },
      { name: "Henry Scott", image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61" },
    ],
  },
  {
    category: "Welfare",
    bg: "bg-white-50",
    candidates: [
      { name: "Joella Adams", image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91" },
      { name: "Liam Turner", image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919" },
      { name: "Isabella Moore", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
      { name: "Ethan Abayomi", image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39" },
      { name: "Queen Oluwaseun", image: "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579" },
    ],
  },
  {
    category: "PRO",
    bg: "bg-blue-50",
    candidates: [
      { name: "Noah Wright", image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef" },
      { name: "Tessy Nwosu", image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df" },
      { name: "Benjamin Olatunj", image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3" },
      { name: "Harper Nelson", image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c" },
      { name: "Lily Orji", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e" },
    ],
  },
 
  {
    category: "Sport Director",
    bg: "bg-blue-50",
    candidates: [
      { name: "Jack Phillips", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a" },
      { name: "Ella Ukejeh", image: "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579" },
      { name: "Matthew Asawo", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7" },
      { name: "Abigail Evans", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
      { name: "Bassey Edwards", image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12" },
    ],
  },
];

export default function VotePage() {
  const handleVote = (category, name) => {
    if (localStorage.getItem(category)) {
      alert("You have already voted in this category.");
      return;
    }
    localStorage.setItem(category, name);
    alert(`You voted for ${name} in ${category}`);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-center py-12 text-[#1E3A8A] mt-15">
        CAST YOUR VOTE
      </h1>

      {data.map((section, index) => (
        <div key={index} className={`${section.bg} py-14`}>
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-center mb-10 text-gray-800">
              {section.category}
            </h2>

            {/* One Row - No Overflow */}
            <div className="grid grid-cols-5 gap-6">
              {section.candidates.map((candidate, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 flex flex-col justify-between"
                >
                  <div className="w-full h-40 overflow-hidden rounded-xl mb-4">
                    <img
                      src={candidate.image}
                      alt={candidate.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-sm font-semibold text-center text-gray-800 mb-4">
                    {candidate.name}
                  </h3>

                  <button
                    onClick={() =>
                      handleVote(section.category, candidate.name)
                    }
                    className="bg-[#1E3A8A] text-white py-2 rounded-lg hover:bg-blue-700 transition w-full text-sm"
                  >
                    Vote
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}