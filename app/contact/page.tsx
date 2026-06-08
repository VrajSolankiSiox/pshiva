import React from "react";

export default function page() {
  return (
    <main className="">
      <section className="relative h-[400px] overflow-hidden bg-zinc-700">
        <div className="absolute inset-0 bg-black/35 z-10" />
        <img
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1670351955985-72Y0U3KRLW6RN5O563H9/iStock_000007917325_XXXLarge.jpg"
          alt="Our Portfolio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex h-[400px] items-end px-10 pb-20 sm:px-16 lg:px-20">
          <h1 className="w-full max-w-7xl mx-auto text-4xl font-normal leading-tight text-white lg:text-6xl tracking-tight">
            Contact
          </h1>
        </div>
      </section>
      <section className="bg-white p-8 max-w-md font-sans text-gray-900">
        {/* Company Name */}
        <h2 className="font-bold text-xl mb-4 tracking-wide text-black">
          PShiva
        </h2>

        {/* Address Section */}
        <div className="text-base leading-relaxed mb-6">
          <p>101 Eagles Point Parkway</p>
          <p>Suite B</p>
          <p>Stockbridge, GA 30281</p>
        </div>

        {/* Contact Section */}
        <div className="text-base leading-relaxed">
          <p className="mb-2">
            <a
              href="mailto:jeff.schneider@ymhospitality.com"
              className="text-blue-600 underline hover:text-blue-800"
            >
              jeff.schneider@ymhospitality.com
            </a>
          </p>
          <p>
            <span className="font-normal">Phone.</span> 678.782.7444
          </p>
          <p>
            <span className="font-normal">Fax.</span> 678.782.7438
          </p>
        </div>
      </section>
    </main>
  );
}
