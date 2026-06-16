export default function FleetWithUsPage() {
  const process = [
    {
      step: "01",
      title: "Submit Fleet Details",
      desc:
        "Share your vehicle information, operating routes, and transportation capabilities with our onboarding team.",
    },
    {
      step: "02",
      title: "Verification & Approval",
      desc:
        "Our team reviews documents, validates standards, and approves eligible fleet partners.",
    },
    {
      step: "03",
      title: "Contract & Activation",
      desc:
        "After approval, agreements are completed and your fleet becomes operational within our network.",
    },
    {
      step: "04",
      title: "Receive Business Orders",
      desc:
        "Start receiving transport opportunities and expand business through our logistics ecosystem.",
    },
  ];

  const specs = [
    ["Mini Truck", "0.5–2 Ton", "City Delivery"],
    ["LCV", "2–7 Ton", "Regional Transport"],
    ["Container", "20–32 Ton", "Industrial Cargo"],
    ["Trailer", "30–45 Ton", "Heavy Logistics"],
    ["ODC Vehicle", "Custom", "Over Dimensional Cargo"],
  ];

  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">

        <img
          src="/services/fleet.jpg"
          alt="Fleet With Us"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">
            Fleet With Us
          </h1>

          <p className="text-white max-w-2xl mx-auto">
            Join TRANZO logistics network and scale your fleet operations.
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="backdrop-blur-xl bg-orange-500 rounded-3xl p-10 border border-white/10">

          <h2 className="text-3xl font-bold mb-8">
            Partner With TRANZO
          </h2>

          <p className="bg-orange-500 text-white leading-9 text-lg">
            TRANZO Global Logistics provides transport partners and fleet
            owners an opportunity to become part of an expanding logistics
            ecosystem designed for operational excellence and sustainable
            growth. We collaborate with individual vehicle owners, transport
            operators, and established fleet companies to deliver reliable
            movement across regional, domestic, and international supply
            chains.

            By joining our fleet network, partners gain access to business
            opportunities, optimized route planning, improved utilization,
            transparent communication, and long-term collaboration. Our goal
            is to reduce idle vehicle time while increasing operational
            efficiency and customer satisfaction.

            We support multiple vehicle categories including mini trucks,
            containers, trailers, ODC movement units, and commercial freight
            carriers. Every onboarding process is structured to ensure quality,
            compliance, and service consistency.

            Whether you operate a single vehicle or manage an extensive
            transportation network, TRANZO enables scalable growth through
            technology-driven logistics support and a professional service
            environment.
          </p>

        </div>
      </section>

      {/* Process */}

      <section className="max-w-7xl mx-auto px-6 pb-20">

        <h2 className="text-center text-4xl font-bold mb-12">
          Fleet Joining Process
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {process.map((item) => (
            <div
              key={item.step}
              className="bg-orange-500 border border-white/10 rounded-3xl p-8"
            >
              <div className="text-5xl font-bold text-cyan-400 mb-4">
                {item.step}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-black">
                {item.title}
              </h3>

              <p className="text-white">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* Specifications */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-center text-4xl font-bold mb-10 text-orange-500s  ">
          Vehicle Fleet Specifications
        </h2>

        <div className="overflow-hidden rounded-3xl border border-white/10">

          <table className="w-full">

            <thead className="bg-cyan-600">

              <tr>
                <th className="p-5 text-left">
                  Vehicle Type
                </th>

                <th className="p-5 text-left">
                  Capacity
                </th>

                <th className="p-5 text-left">
                  Usage
                </th>
              </tr>

            </thead>

            <tbody>

              {specs.map((row, i) => (
                <tr
                  key={i}
                  className="border-t border-white/10 bg-white/5"
                >
                  <td className="p-5">
                    {row[0]}
                  </td>

                  <td className="p-5">
                    {row[1]}
                  </td>

                  <td className="p-5">
                    {row[2]}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}