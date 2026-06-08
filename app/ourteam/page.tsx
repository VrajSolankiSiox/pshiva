"use client";
import React, { useState } from "react";

export default function page() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const teamMembers = [
    {
      id: 1,
      name: "Jigar Patel",
      title: "Chairman",
      bio: "Jay Patel is considered a pioneer in the hotel industry with over 30 years experience in the hotel industry. He has expertise in hotel management, hotel construction and remodeling. He started in the industry operating an independent hotel and quickly moved on to managing 15 properties. He has owned and operated such branded hotels as the Comfort Inn, Days Inn and a Super 8 property. Upon moving to McDonough, GA, he opened the Best Western hotel and was honored with several awards.",
      additionalInfo:
        "Mr. Patel is a current member and former director of the AAHOA and also a Former Best Western Governor",
    },
    {
      id: 2,
      name: "Nick Patel",
      title: "Chief Executive Officer",
      bio: "Nick Patel brings a dynamic approach to asset enhancement and digital transformation across our portfolio. With over 15 years of specialized hospitality experience, he oversees strategic acquisitions and brand positioning strategies that maximize long-term investor returns.",
      additionalInfo:
        "He holds an MBA in Hospitality Management and frequently speaks at national lodging conferences.",
    },
    {
      id: 3,
      name: "Jeff Schneider",
      title: "Chief Financial Officer",
      bio: "Jeff Schneider manages the comprehensive financial architecture of the organization, including capital allocation, fiscal reporting, and risk management. Before joining the executive team, Jeff spent two decades leading corporate restructuring and financial strategy for major global hospitality brands.",
      additionalInfo:
        "He is a Certified Public Accountant (CPA) and an active member of the Hospitality Financial and Technology Professionals (HFTP) association.",
    },
    {
      id: 4,
      name: "Lenore Broadley",
      title: "VP of Human Resources",
      bio: "Lenore Broadley directs all facets of human resource management, including talent acquisition, organizational development, and employee relations. She has successfully cultivated an inclusive corporate culture that empowers team members across dozens of regional operations.",
      additionalInfo:
        "Lenore holds a Master's degree in Human Capital Development and is certified by the Society for Human Resource Management (SHRM-SCP).",
    },
    {
      id: 5,
      name: "Diane Slaughter",
      title: "Director of Operations",
      bio: "Diane Slaughter oversees daily operations across all corporate and franchised properties, ensuring strict adherence to global brand standards and exceptional guest satisfaction metrics. Her operational frameworks have consistently reduced overhead while improving overall service delivery.",
      additionalInfo:
        "She previously served as regional director for several luxury resort chains across the Southeastern United States.",
    },
    {
      id: 6,
      name: "Judy Kujawski",
      title: "General Counsel",
      bio: "Judy Kujawski leads the legal department, managing corporate governance, regulatory compliance, franchise agreements, and real estate acquisitions. With a sharp focus on mitigating risk, Judy has safely guided the company through major multi-million dollar property portfolio updates.",
      additionalInfo:
        "She earned her Juris Doctor from Georgetown University Law Center and has been practicing hospitality law for over 20 years.",
    },
    {
      id: 7,
      name: "Kurt Russell",
      title: "Head of Marketing",
      bio: "Kurt Russell drives the overarching marketing and brand identity initiatives for the company. He specializes in deploying data-driven digital campaigns, customer loyalty programs, and high-impact public relations strategies that consistently elevate property visibility and booking conversion metrics.",
      additionalInfo:
        "Kurt is a graduate of the Northwestern University Medill School of Journalism.",
    },
    {
      id: 8,
      name: "Frances Kalema",
      title: "Director of Sustainability",
      bio: "Frances Kalema spearheads the organization's sustainability goals and eco-friendly infrastructure initiatives. She designs frameworks that minimize carbon footprints, reduce energy waste, and secure green certifications for both historic remodels and brand-new builds.",
      additionalInfo:
        "She serves as an advisory consultant to several international eco-tourism boards.",
    },
    {
      id: 9,
      name: "Delroy Stewart",
      title: "Chief Technology Officer",
      bio: "Delroy Stewart leads the technological vision of the organization, specializing in cloud-based property management systems, advanced guest network security, and AI-driven automation. His innovations have streamlined back-of-house workflows and modernized the digital guest journey.",
      additionalInfo:
        "Delroy holds a degree in Computer Science from Georgia Tech.",
    },
  ];
  return (
    <div>
      <section className="relative h-[400px] overflow-hidden bg-zinc-700">
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex h-[400px] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="max-w-7xl text-4xl font-normal leading-tight text-white lg:text-6xl">
            Our Team
          </h1>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full max-w-6xl mx-auto px-4 py-12 bg-white font-sans selection:bg-gray-100">
        <div className="border-b border-gray-300">
          {teamMembers.map((person) => {
            const isOpen = openId === person.id;
            return (
              <div key={person.id} className="border-t border-gray-300">
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(person.id)}
                  className="w-full flex justify-between items-center py-5 text-left group focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-xl md:text-2xl font-normal text-gray-900 tracking-tight group-hover:text-gray-600 transition-colors duration-200">
                    {person.name}
                  </span>
                  <span className="text-gray-900 p-1">
                    {isOpen ? (
                      /* Up Chevron Icon */
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 15.75l7.5-7.5 7.5 7.5"
                        />
                      </svg>
                    ) : (
                      /* Down Chevron Icon */
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    )}
                  </span>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-8"
                      : "grid-rows-[0fr] opacity-0 overflow-hidden"
                  }`}
                >
                  <div className="overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Subtle multi-column layout spacing to match the indentation from the image */}
                    <div className="md:col-start-5 md:col-span-8 space-y-5 text-[15px] md:text-base text-gray-800 leading-relaxed max-w-3xl">
                      <p className="italic text-gray-600 font-serif">
                        {person.title}
                      </p>
                      <p>{person.bio}</p>
                      {person.additionalInfo && (
                        <p className="text-sm md:text-[15px] text-gray-700 pt-2">
                          {person.additionalInfo}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
