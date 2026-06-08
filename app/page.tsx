"use client";

import { useState } from "react";

const services = [
  {
    title: "Operations",
    content: "Guest Services, Housekeeping, Maintenance, Back Office",
  },
  {
    title: "Financials",
    content: "Guest Services, Housekeeping, Maintenance, Back Office",
  },
  {
    title: "Marketing & Sales",
    content: "Brand Strategies, Local Marketing, Internet Marketing",
  },
  {
    title: "Food & Beverage",
    content: "Restaurant, Banquets, Room Service, Special Events",
  },
  {
    title: "Development & Construction",
    content: "New Construction, Renovations, Repairs, Additions",
  },
  {
    title: "Human Resources",
    content: "Hiring, Training, Continuous Education",
  },
];

export default function Home() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="bg-white text-black">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351967132-UVLXFM2HA9RNR3V6AMO8/atlbw_Exterior%2BDay-low%2Bres.jpg"
          alt="Hotel Exterior"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex min-h-[92vh] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="max-w-7xl text-4xl font-normal leading-tight text-white  ">
            Our mission is to exceed our customers&apos; expectations through
            exceptional hotel management services and quality hotel products.
          </h1>
        </div>
      </section>

      {/* Overview Section */}
      <section className="mx-auto grid max-w-[1580px] gap-16 px-10 py-24 sm:px-16 lg:grid-cols-[0.86fr_1.5fr] lg:px-20">
        <div className="overflow-hidden rounded-[44px]">
          <img
            className="h-full min-h-[420px] w-full object-cover"
            src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351967138-PSQ1I3X0RBEWQ1NG3E1O/about_bg.png"
            alt="Hotel Atrium"
          />
        </div>

        <div className="pt-4">
          <h2 className="mb-10 text-5xl font-normal lg:text-6xl">Overview</h2>

          <p className="max-w-4xl text-2xl leading-relaxed">
            PShiva is a full service hotel development and management company
            that was founded in 2005 by Jay Patel and Nick Patel. We develop,
            build and manage hotels both for our owned assets and for our 3rd
            party management contracts.
          </p>
        </div>
      </section>

      {/* Services FAQ Section */}
      <section className="mx-auto grid max-w-[1760px] gap-16 px-10 pb-40 sm:px-16 lg:grid-cols-[1fr_1.05fr] lg:px-20">
        <div>
          <h2 className="mb-12 text-5xl font-normal lg:text-6xl">
            Our Services
          </h2>

          <p className="max-w-3xl text-2xl leading-relaxed">
            Our management expertise spans the full spectrum of services to
            develop and operate a successful hotel.
          </p>
        </div>

        <div>
          {services.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={service.title}
                className="border-t border-black last:border-b"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="flex w-full items-center justify-between py-7 text-left cursor-pointer"
                >
                  <span className="text-2xl">{service.title}</span>

                  <span
                    className={`text-4xl font-light transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-40 pb-7 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pr-12 text-lg leading-relaxed text-gray-700">
                    {service.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
