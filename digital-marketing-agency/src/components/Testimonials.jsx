const testimonials = [
  {
    name: "Arjun Mehta",
    company: "FitLife Studios, Mumbai",
    result: "3.2x ROAS in 60 days",
    text: "Before GrowthEdge, we were burning money on ads with zero idea what was working. Within 2 months, our cost per lead dropped by 60% and our revenue crossed ₹40L/month for the first time.",
    avatar: "AM",
    color: "bg-blue-600",
  },
  {
    name: "Priya Nair",
    company: "LuxeDecor, Bangalore",
    result: "₹1.2Cr revenue in Q1",
    text: "They completely revamped our Meta strategy and built a funnel that actually converts. We went from inconsistent clients to a full pipeline. The team is responsive and genuinely invested in our growth.",
    avatar: "PN",
    color: "bg-purple-600",
  },
  {
    name: "Rohit Kapoor",
    company: "EduPro Academy, Delhi",
    result: "5x increase in quality leads",
    text: "We tried 3 agencies before GrowthEdge. None came close. They understood our niche, built a content system, and the leads we get now are actually ready to buy. Highly recommend!",
    avatar: "RK",
    color: "bg-green-700",
  },
  {
    name: "Sneha Desai",
    company: "CloudTech Solutions, Pune",
    result: "₹80L pipeline in 45 days",
    text: "The growth audit was eye-opening. They identified 3 gaps in our funnel I had no idea about. After implementation, our SQL-to-close rate improved dramatically. Worth every rupee.",
    avatar: "SD",
    color: "bg-orange-600",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-black py-16 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-yellow-400/10 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-yellow-400/30">
            Client Results
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">
            Real Businesses. Real Growth.
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Don't take our word for it — here's what our clients say after
            working with us.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 flex flex-col gap-4 hover:border-yellow-400/40 transition-colors"
            >
              {/* Result badge */}
              <span className="bg-yellow-400/10 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full self-start border border-yellow-400/20">
                📈 {t.result}
              </span>

              {/* Quote */}
              <p className="text-gray-300 text-sm leading-relaxed">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className={`${t.color} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.company}</p>
                </div>
                <div className="ml-auto text-yellow-400 text-sm">★★★★★</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
