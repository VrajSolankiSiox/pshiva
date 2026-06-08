import React from "react";

export default function Page() {
  const hotels = [
    {
      id: 1,
      name: "Embassy Suites by Hilton Atlanta Airport North",
      addressLine1: "3450 International Blvd",
      addressLine2: "Hapeville, GA 30354",
      phone: "(404) 768-1500",
      imageUrl:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 2,
      name: "Embassy Suites by Hilton Atlanta Airport",
      addressLine1: "4700 Southport Rd",
      addressLine2: "Atlanta, GA 30337",
      phone: "(404) 767-1988",
      imageUrl:
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 3,
      name: "DoubleTree by Hilton Hattiesburg",
      addressLine1: "10 Gateway Dr",
      addressLine2: "Hattiesburg, MS 39402",
      phone: "(601) 296-0302",
      imageUrl:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 4,
      name: "Hampton Inn & Suites Savannah Historic District",
      addressLine1: "603 West Oglethorpe Ave",
      addressLine2: "Savannah, GA 31401",
      phone: "(912) 721-1600",
      imageUrl:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 5,
      name: "Hilton Garden Inn Orlando Downtown",
      addressLine1: "401 North Magnolia Ave",
      addressLine2: "Orlando, FL 32801",
      phone: "(407) 455-7440",
      imageUrl:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 6,
      name: "Courtyard by Marriott Nashville Downtown",
      addressLine1: "170 4th Avenue North",
      addressLine2: "Nashville, TN 37219",
      phone: "(615) 256-0900",
      imageUrl:
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.marriott.com",
    },
    {
      id: 7,
      name: "Hyatt Place Charlotte Downtown",
      addressLine1: "222 South Caldwell St",
      addressLine2: "Charlotte, NC 28202",
      phone: "(704) 227-0500",
      imageUrl:
        "https://images.unsplash.com/photo-1455587734955-081b22074842?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hyatt.com",
    },
    {
      id: 8,
      name: "Homewood Suites by Hilton Austin Downtown",
      addressLine1: "78 East Avenue",
      addressLine2: "Austin, TX 78701",
      phone: "(512) 474-0888",
      imageUrl:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
    {
      id: 9,
      name: "The Westin Dallas Downtown",
      addressLine1: "1201 Main Street",
      addressLine2: "Dallas, TX 75202",
      phone: "(972) 584-6650",
      imageUrl:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.marriott.com",
    },
    {
      id: 10,
      name: "Residence Inn by Marriott Miami Beach",
      addressLine1: "4001 Alton Road",
      addressLine2: "Miami Beach, FL 33140",
      phone: "(303) 534-1122",
      imageUrl:
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.marriott.com",
    },
    {
      id: 11,
      name: "Holiday Inn Express Phoenix Downtown",
      addressLine1: "620 North 6th Street",
      addressLine2: "Phoenix, AZ 85004",
      phone: "(602) 452-2020",
      imageUrl:
        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.ihg.com",
    },
    {
      id: 12,
      name: "The Drake Hotel Chicago",
      addressLine1: "140 East Walton Place",
      addressLine2: "Chicago, IL 60611",
      phone: "(312) 787-2200",
      imageUrl:
        "https://images.unsplash.com/photo-1529290130-4ca3753253ae?auto=format&fit=crop&w=800&q=80",
      exploreUrl: "https://www.hilton.com",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner Section */}
      <section className="relative h-[400px] overflow-hidden bg-zinc-700">
        <div className="absolute inset-0 bg-black/35 z-10" />
        <img
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351958199-U98YGG4GBLZ7687SWH6Q/148050091.jpg"
          alt="Our Portfolio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex h-[400px] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="w-full max-w-7xl mx-auto text-4xl font-normal leading-tight text-white lg:text-6xl tracking-tight">
            Our Portfolio
          </h1>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <section className="w-full py-20 px-6 sm:px-12 lg:px-20 font-sans selection:bg-slate-100">
        <div className="max-w-5xl mx-auto">
          {/* Main Grid Subheader */}
          <h2 className="text-2xl md:text-3xl font-normal text-center text-gray-900 mb-16 tracking-tight">
            Current Properties
          </h2>

          {/* Responsive 12-Hotel Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
            {hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="flex flex-col items-center text-center group"
              >
                {/* 4:3 Architectural Framework Aspect Box */}
                <div className="w-full aspect-[4/3] overflow-hidden bg-gray-50 mb-6 border border-gray-100 shadow-sm">
                  <img
                    src={hotel.imageUrl}
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Information Metadata */}
                <div className="flex flex-col items-center flex-grow w-full max-w-sm px-1">
                  <h3 className="text-base md:text-lg font-normal text-gray-950 mb-4 min-h-[3.5rem] flex items-center justify-center leading-snug">
                    {hotel.name}
                  </h3>

                  <div className="text-sm text-gray-600 font-light space-y-1 mb-6 leading-relaxed">
                    <p>{hotel.addressLine1}</p>
                    <p>{hotel.addressLine2}</p>
                    <p className="pt-2 font-normal text-gray-500">
                      {hotel.phone}
                    </p>
                  </div>

                  {/* Operational Blue Action Link */}
                  <a
                    href={hotel.exploreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#002d4e] text-white text-xs md:text-sm font-medium tracking-wide px-9 py-2.5 transition-colors duration-200 hover:bg-[#004273] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#002d4e]"
                  >
                    Explore
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
