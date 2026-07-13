import { useState } from "react";

const WHATSAPP_NUMBER = "919999999999"; // Replace with actual WhatsApp number

const budgetOptions = [
  "Under ₹50,000/month",
  "₹50,000 – ₹1,00,000/month",
  "₹1,00,000 – ₹3,00,000/month",
  "₹3,00,000 – ₹5,00,000/month",
  "Above ₹5,00,000/month",
];

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    budget: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.company.trim()) errs.company = "Company name is required.";
    if (!/^[6-9]\d{9}$/.test(form.phone))
      errs.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!form.budget) errs.budget = "Please select your monthly budget.";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Build WhatsApp message
    const message = encodeURIComponent(
      `Hello! I just filled out the Growth Audit form.\n\n` +
        `👤 Name: ${form.name}\n` +
        `🏢 Company: ${form.company}\n` +
        `📱 Phone: ${form.phone}\n` +
        `💰 Monthly Budget: ${form.budget}\n\n` +
        `I'd like to book my free growth audit!`
    );

    setSubmitted(true);

    // Redirect to WhatsApp after a short delay so success message shows
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    }, 800);
  };

  return (
    <section
      id="lead-form"
      className="bg-gray-950 py-16 px-4 border-t border-gray-800"
    >
      <div className="max-w-xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-8">
          <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
            Free Strategy Session
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 mb-2">
            Book Your Free Growth Audit
          </h2>
          <p className="text-gray-400 text-sm">
            Fill in your details below. Our expert will call you within{" "}
            <span className="text-yellow-400 font-semibold">10 minutes</span>.
          </p>
        </div>

        {submitted ? (
          /* Success state */
          <div className="bg-green-900/40 border border-green-500 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-green-400 text-xl font-bold mb-2">
              Thank you! Our expert will call you within 10 minutes.
            </h3>
            <p className="text-gray-300 text-sm">
              You're being redirected to WhatsApp to confirm your booking. If
              it doesn't open automatically,{" "}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="text-yellow-400 underline"
              >
                click here
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Your Full Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className={`w-full bg-gray-800 text-white placeholder-gray-500 border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors ${
                  errors.name ? "border-red-500" : "border-gray-600"
                }`}
              />
              {errors.name && (
                <p className="text-red-400 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Company Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. TechCorp Solutions"
                className={`w-full bg-gray-800 text-white placeholder-gray-500 border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors ${
                  errors.company ? "border-red-500" : "border-gray-600"
                }`}
              />
              {errors.company && (
                <p className="text-red-400 text-xs mt-1">{errors.company}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <div className="flex gap-2">
                <span className="bg-gray-700 border border-gray-600 text-gray-300 rounded-lg px-3 py-3 text-sm flex items-center">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  maxLength={10}
                  className={`flex-1 bg-gray-800 text-white placeholder-gray-500 border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors ${
                    errors.phone ? "border-red-500" : "border-gray-600"
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Budget dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Monthly Marketing Budget <span className="text-red-400">*</span>
              </label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className={`w-full bg-gray-800 text-white border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors appearance-none ${
                  errors.budget ? "border-red-500" : "border-gray-600"
                } ${!form.budget ? "text-gray-500" : "text-white"}`}
              >
                <option value="" disabled>
                  Select your monthly budget
                </option>
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.budget && (
                <p className="text-red-400 text-xs mt-1">{errors.budget}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-black text-base py-4 rounded-xl transition-colors shadow-lg shadow-yellow-400/20 mt-2"
            >
              » Book My Free Growth Audit Now
            </button>

            <p className="text-gray-500 text-xs text-center">
              🔒 Your information is 100% secure and will never be shared.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
