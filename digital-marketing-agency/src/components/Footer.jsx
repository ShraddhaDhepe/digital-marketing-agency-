const WHATSAPP_NUMBER = "919999999999";
const PHONE_NUMBER = "+91 99999 99999";
const EMAIL = "hello@growthedge.in";
const ADDRESS = "301, The Business Hub, Andheri West, Mumbai – 400053";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-black font-black text-sm">G</span>
              </div>
              <span className="text-white font-bold text-lg">
                GrowthEdge <span className="text-yellow-400">Media</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's performance-first digital marketing agency. We build
              growth systems, not just run ads.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors"
                >
                  <span>📞</span>
                  <span>{PHONE_NUMBER}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors"
                >
                  <span>💬</span>
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors"
                >
                  <span>✉️</span>
                  <span>{EMAIL}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <span className="mt-0.5">📍</span>
                <span>{ADDRESS}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Book Free Audit", href: "#lead-form" },
                { label: "Client Results", href: "#testimonials" },
                { label: "FAQs", href: "#faq" },
                { label: "WhatsApp Us", href: `https://wa.me/${WHATSAPP_NUMBER}` },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="text-gray-400 hover:text-yellow-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} GrowthEdge Media. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-600">
            <span>Privacy Policy</span>
            <span>·</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
