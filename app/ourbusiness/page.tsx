import React from "react";

const services = [
  {
    title: "Operations",
    description: "Guest Services, Housekeeping, Maintenance, Back Office",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Financials",
    description:
      "Revenue Management, Budgeting, Forecasting, Asset Optimization",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Marketing & Sales",
    description: "Brand Strategies, Local Marketing, Internet Marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Food & Beverage",
    description: "Restaurant, Banquets, Room Service, Special Events",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Development & Construction",
    description: "New Construction, Renovations, Repairs, Additions",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Human Resources",
    description: "Hiring, Training, Continuous Education",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function page() {
  return (
    <div>
      <section className="relative h-[400px] overflow-hidden">
        <img
          className="absolute inset-0 h-[400px] w-full object-cover"
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351963818-N26FLKUPKKT4LIEGD94I/image3.jpg"
          alt="Hotel Exterior"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 flex h-[400px] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="max-w-7xl text-4xl font-normal leading-tight text-white lg:text-6xl">
            Our Business
          </h1>
        </div>
      </section>
      <section className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="   ">
            {/* <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
              Hospitality Management
            </p>

            <h2 className="text-4xl font-light tracking-tight text-black md:text-5xl">
              Why <span className="font-medium">Pshiva</span>
            </h2> */}

            <p className="mt-8 text-lg leading-8 text-neutral-600">
              Pshiva understands that consistently providing guests with
              exceptional service and quality experiences at a fair value is
              essential to achieving strong financial performance. Our executive
              team takes a hands-on approach to improving asset value,
              profitability, and long-term success.
            </p>

            <p className="mt-4 text-lg leading-8 text-neutral-600">
              Our management expertise spans the full spectrum of services
              required to develop, operate, and grow successful hospitality
              properties.
            </p>
          </div>

          {/* Services */}
          <div className="mt-24 space-y-28">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid items-center gap-12 lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-[380px] w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-3xl font-light text-black">
                    {service.title}
                  </h3>

                  <div className="mt-4 h-[2px] w-16 bg-black" />

                  <p className="mt-6 text-lg leading-8 text-neutral-600">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
