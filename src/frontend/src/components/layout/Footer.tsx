import { Link } from "@tanstack/react-router";

const footerLinks = {
  "Quick Links": [
    { label: "Home", to: "/" },
    { label: "Login", to: "/login" },
    { label: "Register", to: "/register" },
    { label: "Search Taxpayer", to: "/search-taxpayer" },
    { label: "e-Way Bill", to: "/eway-bill" },
    { label: "Track Refund", to: "/payment" },
  ],
  Services: [
    { label: "Returns Filing", to: "/returns" },
    { label: "New Registration", to: "/registration" },
    { label: "Amendment", to: "/registration" },
    { label: "Cancellation", to: "/registration" },
    { label: "Payment of Tax", to: "/payment" },
    { label: "Refund", to: "/payment" },
  ],
  Help: [
    { label: "Help & FAQ", to: "/help" },
    { label: "HSN/SAC Code Lookup", to: "/help" },
    { label: "Tax Calculator", to: "/help" },
    { label: "User Manual", to: "/documents" },
    { label: "Grievance", to: "/help" },
  ],
  "Important Links": [
    { label: "CBIC", to: "/help" },
    { label: "Income Tax", to: "/help" },
    { label: "MCA", to: "/help" },
    { label: "ICAI", to: "/help" },
    { label: "NACIN", to: "/help" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gov-navy text-white mt-8">
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-gov-gold font-semibold text-sm mb-3 uppercase tracking-wide border-b border-gov-blue pb-2">
                {section}
              </h4>
              <ul className="space-y-1.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-gray-300 text-xs hover:text-gov-gold transition-colors"
                    >
                      ▸ {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gov-blue pt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-400 text-center">
              <p className="mb-1">
                <strong className="text-gov-gold">⚠ DISCLAIMER:</strong> This
                portal is for learning purposes only. It is not affiliated with
                the Government of India or the real GST portal.
              </p>
              <p>Intended for GST students and Chartered Accountants only.</p>
            </div>
            <div className="text-center text-xs text-gray-400">
              <p>© {year} Arjuna GST Learning Portal</p>
              <p className="mt-1">
                Built with ❤ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gov-gold hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
