export default function Hero() {
  return (
    <section className="min-h-screen bg-black flex flex-col items-center justify-center px-4 pt-20 pb-10">
      {/* Top urgency banner */}
      <div className="bg-yellow-400 text-black text-center font-bold text-sm sm:text-base px-6 py-3 rounded-xl mb-8 max-w-xl w-full">
        For Businesses Spending Over ₹1 Lakh/Month on Marketing Only!
      </div>

      {/* Main headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white text-center leading-tight max-w-3xl mb-4">
        The Digital Marketing System That Makes You The{" "}
        <span className="text-yellow-400">Default Choice</span> For Your
        Customers (Build Trust at Scale!)
      </h1>

      {/* Sub-headline */}
      <p className="text-red-400 text-center text-base sm:text-lg font-semibold max-w-2xl mb-8">
        (We offer a Free Growth Audit – so you can validate our strategy before
        you commit!)
      </p>

      {/* Stats row */}
      <div className="flex flex-wrap justify-center gap-6 mb-10">
        {[
          { value: "200+", label: "Clients Scaled" },
          { value: "₹50Cr+", label: "Revenue Generated" },
          { value: "4.9★", label: "Client Rating" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center bg-gray-900 border border-gray-700 rounded-xl px-6 py-4 min-w-[110px]"
          >
            <span className="text-yellow-400 text-2xl font-black">
              {stat.value}
            </span>
            <span className="text-gray-300 text-xs mt-1">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* CTA button */}
      <a
        href="#lead-form"
        className="bg-yellow-400 hover:bg-yellow-300 text-black text-lg font-black px-8 py-4 rounded-xl transition-colors shadow-lg shadow-yellow-400/20 flex flex-col items-center"
      >
        <span>» Book Your Free Growth Audit «</span>
        <span className="text-xs font-semibold mt-1 opacity-70">
          Only 5 Slots Available This Month
        </span>
      </a>

      {/* Trust line */}
      <p className="text-gray-500 text-xs mt-6 text-center">
        No credit card required · 100% Free · Results-focused strategy call
      </p>
    </section>
  );
}
