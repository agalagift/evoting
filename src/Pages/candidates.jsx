import React from "react";

const data = [
  {
    category: "Presidential Candidates",
    bg: "bg-blue-50",
    
    candidates: [
      {
        name: "Emmanuel Adeyemi",
        manifesto:
          "I will promote transparency, academic excellence and student unity across campus.Focused on sustainable projects that will benefit not just us today, but every student who follows in our footsteps",
        image:
          "https://images.unsplash.com/photo-1675383094481-3e2088da943b",
      },
      {
        name: "Jane Gabriel",
        manifesto:
          "Focused on inclusive leadership and innovative solutions. Focused on sustainable projects that will benefit not just us today, but every student who follows in our footsteps",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      },
      {
        name: "Michael Brown",
        manifesto:
          "Committed to accountability and student empowerment. Dedicated to systemic change. I’m not here to maintain the status quo; I’m here to elevate our standards.",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
      },
      {
        name: "Sarah Johnson",
        manifesto:
          "Building stronger communication between students and management. Your voice is my command. I promise a leadership style that listens first and acts decisively for the common good",
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      },
      {
        name: "David Wilson",
        manifesto:
          "Creating opportunities for growth and leadership. Bringing 21st-century solutions to age-old campus challenges. Let’s build a smarter, more efficient community together.",
        image:
          "https://images.unsplash.com/photo-1675383094481-3e2088da943b",
      },
    ],
  },

  {
    category: "Vice Presidential Candidates",
    bg: "bg-white-50",
    candidates: [
      {
        name: "Grace Taylor",
        manifesto:
          "Supporting student initiatives and fostering unity.The power behind the throne. I’m here to ensure every policy is executed and every committee delivers results.",
        image:
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
      },
      {
        name: "Daniel Clark",
        manifesto:
          "Promoting academic excellence and fairness.My primary focus is academic welfare and internal relations. If it matters to you, it’s a priority for me",
        image:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      },
      {
        name: "Olivia Martinez",
        manifesto:
          "Encouraging student participation and transparency.Turning big dreams into actionable plans. I bring structure, order, and reliability to the executive team.",
        image:
          "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
      },
      {
        name: "James Anderson",
        manifesto:
          "Driving innovation in student governance.Connecting the executive branch with the student body. I am your direct line to the president’s office.",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
      },
      {
        name: "Emily White",
        manifesto:
          "Committed to inclusive representation. Supporting the vision while driving internal growth. I’m here to make sure we don't just promise, but perform.",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
      },
    ],
  },

  {
    category: "Financial Secretary",
    bg: "bg-blue-50",
    candidates: [
      {
        name: "Samuel Lee",
        manifesto:
          "Ensuring financial transparency and accountability.Every cent accounted for. I’ll publish monthly financial statements so you know exactly where your money goes.",
        image:
          "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
      },
      {
        name: "Sophia Harris",
        manifesto:
          "Responsible budgeting for student programs.We shouldn't just rely on dues. I’ll pursue corporate sponsorships to fund our ambitious projects.",
        image:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
      },
      {
        name: "William Young",
        manifesto:
          "Efficient financial planning and reporting.Integrity is non-negotiable. I promise strict adherence to the budget and zero tolerance for waste.",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
      },
      {
        name: "Ayomide Kingsley",
        manifesto:
          "Smart allocation of student funds.Allocating resources where they matter most. I’ll ensure our funds are used to maximize student benefit.",
        image:
          "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
      },
      {
        name: "Henry Scott",
        manifesto:
          "Transparent and accountable financial management.Digitizing our payment systems for seamless, receipt-backed transactions and zero queues.",
        image:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      },
    ],
  },

  {
    category: "Welfare",
    bg: "bg-white-50",
    candidates: [
      {
        name: "Joella Adams",
        manifesto:
          "Improving student welfare and wellbeing.Because student life is hard. I’ll be your advocate for mental health, housing issues, and personal support.",
        image:
          "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
      },
      {
        name: "Liam Turner",
        manifesto:
          "Advocating for better student support services.Focused on the essentials: clean water, stable electricity, and affordable food options on campus.",
        image:
          "https://images.unsplash.com/photo-1531384441138-2736e62e0919",
      },
      {
        name: "Isabella Moore",
        manifesto:
          "Creating a safe and inclusive environment.A secure campus is a happy campus. I’ll work tirelessly to improve lighting and security for everyone.",
        image:
          "https://images.unsplash.com/photo-1517841905240-472988babdf9",
      },
      {
        name: "Ethan Abayomi",
        manifesto:
          "Enhancing student living conditions.Ensuring the clinic is stocked and students have access to affordable healthcare and sanitary products.",
        image:
          "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
      },
      {
        name: "Queen Oluwaseun",
        manifesto:
          "Prioritizing mental health awareness.Organizing workshops on life skills, financial literacy, and stress management to help you thrive, not just survive",
        image:
          "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579",
      },
    ],
  },

  {
    category: "PRO",
    bg: "bg-blue-50",
    candidates: [
      {
        name: "Noah Wright",
        manifesto:
          "Strengthening communication channels.Zero rumors, 100% facts. I’ll ensure every student knows what’s happening before it happens.",
        image:
          "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",
      },
      {
        name: "Tessy Nwosu",
        manifesto:
          "Promoting transparency and engagement.Rebranding our association to the world. I’ll ensure we are respected across the faculty and beyond.",
        image:
          "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df",
      },
      {
        name: "Benjamin Olatunji",
        manifesto:
          "Enhancing media presence.Modernizing our communication through active social media, newsletters, and instant feedback loops.",
        image:
          "https://images.unsplash.com/photo-1504257432389-52343af06ae3",
      },
      {
        name: "Harper Nelson",
        manifesto:
          "Clear and effective communication. Transparency is key. I’ll provide regular, honest updates on what the executive team is doing with your mandate.",
        image:
          "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
      },
      {
        name: "Lily Orji",
        manifesto:
          "Improving student awareness.Highlighting student achievements and telling our story to attract sponsors and opportunities",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      },
    ],
  },

  {
    category: "Sport Director",
    bg: "bg-white-50",
    candidates: [
      {
        name: "Jack Phillips",
        manifesto:
          "Developing competitive sports programs.Every cent accounted for. I’ll publish monthly financial statements so you know exactly where your money goes.Every cent accounted for. I’ll publish monthly financial statements so you know exactly where your money goes.",
        image:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      },
      {
        name: "Ella Ukejeh",
        manifesto:
          "Encouraging sports participation. We shouldn't just rely on dues. I’ll pursue corporate sponsorships to fund our ambitious projects.",
        image:
          "https://images.unsplash.com/photo-1686628101951-ce2bd65ab579",
      },
      {
        name: "Matthew Asawo",
        manifesto:
          "Improving sports facilities.Integrity is non-negotiable. I promise strict adherence to the budget and zero tolerance for waste",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
      },
      {
        name: "Abigail Evans",
        manifesto:
          "Promoting teamwork and unity.llocating resources where they matter most. I’ll ensure our funds are used to maximize student benefit",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      },
      {
        name: "Bassey Edwards",
        manifesto:
          "Organizing exciting sports events.llocating resources where they matter most. I’ll ensure our funds are used to maximize student benefit",
        image:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      },
    ],
  },
];

export default function CandidatesPage() {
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
      <h1 className="text-4xl font-bold text-center py-24 text-[#1E3A8A]">
        MEET THE CANDIDATES
      </h1>

      {data.map((section, sectionIndex) => (
        <div key={sectionIndex} className={`${section.bg} py-16`}>
          <h2 className="text-3xl font-semibold text-center mb-14 text-gray-800">
            {section.category}
          </h2>

          {section.candidates.map((candidate, index) => (
            <div key={index} className="max-w-6xl mx-auto mb-20 px-6">
              <div className="grid md:grid-cols-2 gap-10 items-start">

                {/* Image - Fixed size for all cards */}
                <div className={`${index % 2 !== 0 ? "md:order-2" : ""}`}>
                  <div className="w-full h-\[400px\] rounded-3xl overflow-hidden shadow-lg">
                    <img
                      src={candidate.image}
                      alt={candidate.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className={`${index % 2 !== 0 ? "md:order-1" : ""}`}>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {candidate.name}
                  </h3>

                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {candidate.manifesto}
                  </p>

                  <button
                    onClick={() =>
                      handleVote(section.category, candidate.name)
                    }
                    className="bg-[#1E3A8A] text-white px-8 py-3 rounded-lg hover:bg-[#152e6a] transition"
                  >
                    Vote
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}