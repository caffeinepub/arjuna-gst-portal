import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

type SubItem = { label: string; to: string };
type NavItem = {
  label: string;
  to?: string;
  dropdown?: { header: string; items: SubItem[] }[];
};

const navItems: NavItem[] = [
  {
    label: "Services",
    dropdown: [
      {
        header: "Returns",
        items: [
          { label: "File Returns (GSTR-1/3B)", to: "/returns" },
          { label: "GSTR-4 (Composition Annual)", to: "/gstr4" },
          { label: "GSTR-5 (Non-Resident)", to: "/gstr5" },
          { label: "GSTR-6 (ISD Return)", to: "/gstr6" },
          { label: "GSTR-7 (TDS Return)", to: "/gstr7" },
          { label: "GSTR-8 (TCS Return)", to: "/gstr8" },
          { label: "GSTR-9 (Annual Return)", to: "/gstr9" },
          { label: "GSTR-9C (Reconciliation)", to: "/gstr9c" },
          { label: "GSTR-10 (Final Return)", to: "/gstr10" },
          { label: "GSTR-11 (UIN Holder)", to: "/gstr11" },
          { label: "GSTR-2A (Auto-populated)", to: "/gstr2a" },
          { label: "GSTR-2B (Static ITC)", to: "/gstr2b" },
          { label: "Nil Return Filing", to: "/nil-return" },
          { label: "QRMP Scheme", to: "/qrmp" },
          { label: "GST CMP-08", to: "/cmp08" },
          { label: "Invoice Management (IMS)", to: "/ims" },
          { label: "Bulk Upload (JSON/Excel)", to: "/bulk-upload" },
          { label: "Track Return Status", to: "/track-application" },
        ],
      },
      {
        header: "Registration",
        items: [
          { label: "New Registration", to: "/registration" },
          { label: "Amendment of Registration", to: "/amend-registration" },
          {
            label: "Cancellation of Registration",
            to: "/registration-cancellation",
          },
          {
            label: "Registration Certificate",
            to: "/registration-certificate",
          },
          { label: "Composition Scheme", to: "/composition" },
          { label: "Letter of Undertaking (LUT)", to: "/lut" },
          { label: "Advance Ruling (ARA-01)", to: "/advance-ruling" },
          { label: "ITC-04 Job Work Return", to: "/itc04" },
          { label: "GST Practitioner", to: "/gst-practitioner" },
          { label: "Input Service Distributor", to: "/isd" },
          { label: "Track Application Status", to: "/track-application" },
        ],
      },
      {
        header: "Payments",
        items: [
          { label: "Create Challan", to: "/payment" },
          { label: "Voluntary Payment (DRC-03)", to: "/voluntary-payment" },
          { label: "PMT-09 (Transfer ECL)", to: "/pmt09" },
          { label: "TDS/TCS Compliance", to: "/tds-tcs" },
          { label: "Track Payment Status", to: "/track-application" },
          { label: "Electronic Ledgers", to: "/ledger" },
        ],
      },
      {
        header: "Refunds",
        items: [
          { label: "Apply for Refund (RFD-01)", to: "/refund" },
          { label: "Track Refund Status", to: "/refund-status" },
          { label: "Letter of Undertaking", to: "/lut" },
        ],
      },
      {
        header: "ITC & Invoices",
        items: [
          { label: "ITC Ledger & Management", to: "/itc" },
          { label: "ITC Match/Mismatch Report", to: "/match-mismatch" },
          { label: "Outward Supplies Register", to: "/outward-supplies" },
          { label: "Inward Supplies Register", to: "/inward-supplies" },
          { label: "Invoice Management", to: "/invoices" },
          { label: "Know Your Supplier (KYS)", to: "/know-your-supplier" },
        ],
      },
      {
        header: "User Services",
        items: [
          { label: "GSTIN Verification", to: "/gstin-verification" },
          { label: "GSTIN Generator", to: "/gstin-generator" },
          { label: "Search Taxpayer", to: "/search-taxpayer" },
          { label: "GST Tax Calculator", to: "/tax-calculator" },
          { label: "HSN/SAC Code Search", to: "/hsn-search" },
          { label: "Communication Center", to: "/communication-center" },
          { label: "Due Date Calendar", to: "/due-dates" },
        ],
      },
    ],
  },
  {
    label: "e-Invoice",
    dropdown: [
      {
        header: "e-Invoice System",
        items: [
          { label: "Generate e-Invoice (IRN)", to: "/e-invoice" },
          { label: "e-Invoice List", to: "/e-invoice" },
          { label: "e-Invoice Reports", to: "/einvoice-reports" },
          { label: "Cancel e-Invoice", to: "/e-invoice" },
          { label: "Bulk e-Invoice Upload", to: "/bulk-upload" },
          { label: "GSTIN Verification", to: "/gstin-verification" },
        ],
      },
    ],
  },
  { label: "Search Taxpayer", to: "/search-taxpayer" },
  {
    label: "Acts & Rules",
    dropdown: [
      {
        header: "Legislation",
        items: [
          { label: "GST Acts", to: "/acts-rules" },
          { label: "GST Rules", to: "/acts-rules" },
          { label: "Notifications", to: "/acts-rules" },
          { label: "Circulars", to: "/acts-rules" },
          { label: "Orders", to: "/acts-rules" },
          { label: "Press Releases", to: "/acts-rules" },
        ],
      },
    ],
  },
  {
    label: "Help & Taxpayer Facilities",
    dropdown: [
      {
        header: "Help & Support",
        items: [
          { label: "Help Desk", to: "/help" },
          { label: "FAQs", to: "/help" },
          { label: "Grievance Redressal", to: "/grievance" },
          { label: "GST Media / Videos", to: "/gst-media" },
          { label: "GST Seva Kendra Locator", to: "/seva-kendra" },
          { label: "Portal Feedback", to: "/feedback" },
          { label: "GST Tax Calculator", to: "/tax-calculator" },
          { label: "GSTIN Generator", to: "/gstin-generator" },
          { label: "HSN/SAC Code Search", to: "/hsn-search" },
          { label: "Due Date Calendar", to: "/due-dates" },
          { label: "Know Your Jurisdiction", to: "/help" },
        ],
      },
    ],
  },
  {
    label: "e-Way Bill System",
    dropdown: [
      {
        header: "e-Way Bill",
        items: [
          { label: "Generate e-Way Bill", to: "/eway-bill" },
          { label: "Cancel e-Way Bill", to: "/eway-bill" },
          { label: "e-Way Bill Reports", to: "/eway-bill-reports" },
          { label: "Bulk Generation", to: "/bulk-upload" },
          { label: "Print e-Way Bill", to: "/eway-bill" },
          { label: "Update Vehicle Details", to: "/eway-bill" },
        ],
      },
    ],
  },
  {
    label: "GST Law",
    dropdown: [
      {
        header: "Legislation",
        items: [
          { label: "Acts & Rules", to: "/acts-rules" },
          { label: "Notifications", to: "/acts-rules" },
          { label: "Circulars", to: "/acts-rules" },
          { label: "Orders", to: "/demand-orders" },
          { label: "Press Releases", to: "/acts-rules" },
          { label: "AAAR Orders", to: "/advance-ruling" },
        ],
      },
    ],
  },
  {
    label: "Enforcement",
    dropdown: [
      {
        header: "Compliance & Enforcement",
        items: [
          { label: "SCN / Notice Reply", to: "/scn-reply" },
          { label: "My Notices", to: "/notices" },
          { label: "Demand Orders", to: "/demand-orders" },
          { label: "Appeals (APL-01/APL-02)", to: "/appeals" },
          { label: "Personal Hearing", to: "/personal-hearing" },
          { label: "Rectification & Revision", to: "/rectification" },
          { label: "Amnesty Scheme", to: "/amnesty" },
          { label: "Field Visit Response", to: "/scn-reply" },
          { label: "Voluntary Payment (DRC-03)", to: "/voluntary-payment" },
        ],
      },
    ],
  },
  {
    label: "Downloads",
    dropdown: [
      {
        header: "Tools & Files",
        items: [
          { label: "Offline Tools", to: "/documents" },
          { label: "Return Templates", to: "/bulk-upload" },
          { label: "GSTIN Validator", to: "/gstin-verification" },
          { label: "GSTIN Generator", to: "/gstin-generator" },
          { label: "Mobile App", to: "/help" },
          { label: "Help Files", to: "/documents" },
          { label: "User Manual", to: "/gst-media" },
        ],
      },
    ],
  },
  { label: "News & Updates", to: "/notifications" },
];

export default function MegaMenu() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSections, setMobileExpandedSections] = useState<
    string[]
  >([]);
  const navigate = useNavigate();

  const toggleMobileSection = (label: string) => {
    setMobileExpandedSections((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
  };

  const handleMobileNav = (to: string) => {
    navigate({ to });
    setMobileMenuOpen(false);
    setMobileExpandedSections([]);
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav
        className="w-full relative hidden md:block"
        style={{ backgroundColor: "#1E5B95", zIndex: 9999 }}
        data-ocid="nav.section"
      >
        <div className="max-w-7xl mx-auto flex items-stretch overflow-x-auto">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative flex-shrink-0"
              onMouseEnter={() =>
                item.dropdown && setActiveDropdown(item.label)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.to ? (
                <Link
                  to={item.to}
                  className="flex items-center gap-1 px-4 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  type="button"
                  className="flex items-center gap-1 px-4 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}

              {item.dropdown && activeDropdown === item.label && (
                <div
                  className="absolute top-full left-0 bg-white shadow-2xl border border-gov-border"
                  style={{ zIndex: 99999 }}
                >
                  <div className="flex justify-between items-center px-4 py-2 bg-gov-navy text-white text-xs font-semibold">
                    <span>{item.label}</span>
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <div
                    className={`grid gap-0 ${
                      item.dropdown.length > 1
                        ? `grid-cols-${Math.min(item.dropdown.length, 6)}`
                        : "grid-cols-1"
                    }`}
                    style={{
                      minWidth: item.dropdown.length > 1 ? "780px" : "280px",
                    }}
                  >
                    {item.dropdown.map((group) => (
                      <div
                        key={group.header}
                        className="border-r border-gov-border/30 last:border-r-0"
                      >
                        <div className="px-3 py-2 bg-gov-light text-xs font-bold text-gov-navy uppercase tracking-wide border-b border-gov-border">
                          {group.header}
                        </div>
                        {group.items.map((sub) => (
                          <button
                            type="button"
                            key={sub.label}
                            onClick={() => {
                              navigate({ to: sub.to });
                              setActiveDropdown(null);
                            }}
                            className="block w-full text-left px-3 py-1.5 text-xs text-gov-text hover:bg-gov-light hover:text-gov-accent border-b border-gov-border/30 transition-colors"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Nav Bar */}
      <nav
        className="w-full md:hidden flex items-center justify-between px-3 py-2"
        style={{ backgroundColor: "#1E5B95", zIndex: 9999 }}
        data-ocid="nav.section"
      >
        <span className="text-white text-sm font-semibold">Navigation</span>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="text-white p-1.5 rounded hover:bg-white/10 transition-colors"
          aria-label="Open navigation menu"
          data-ocid="nav.open_modal_button"
        >
          <Menu size={22} />
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[99998] md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          onKeyDown={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-[85vw] max-w-sm bg-white z-[99999] shadow-2xl transform transition-transform duration-300 md:hidden overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-ocid="nav.modal"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gov-navy text-white sticky top-0 z-10">
          <span className="font-bold text-sm">GST Portal Menu</span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            aria-label="Close navigation menu"
            data-ocid="nav.close_button"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer Nav Items */}
        <nav className="py-2">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
              {item.to ? (
                // Direct link
                <button
                  type="button"
                  onClick={() => handleMobileNav(item.to!)}
                  className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-gov-navy hover:bg-gov-light transition-colors"
                >
                  {item.label}
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              ) : (
                // Expandable section
                <>
                  <button
                    type="button"
                    onClick={() => toggleMobileSection(item.label)}
                    className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-gov-navy hover:bg-gov-light transition-colors"
                    data-ocid={`nav.${item.label.toLowerCase().replace(/ /g, "_")}.toggle`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`text-gray-400 transition-transform ${
                        mobileExpandedSections.includes(item.label)
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  {mobileExpandedSections.includes(item.label) &&
                    item.dropdown && (
                      <div className="bg-gray-50">
                        {item.dropdown.map((group) => (
                          <div key={group.header}>
                            {/* Group header */}
                            <div className="px-6 py-2 bg-gov-light text-xs font-bold text-gov-navy uppercase tracking-wide border-y border-gov-border">
                              {group.header}
                            </div>
                            {/* Group items */}
                            {group.items.map((sub) => (
                              <button
                                type="button"
                                key={sub.label}
                                onClick={() => handleMobileNav(sub.to)}
                                className="flex items-center gap-2 w-full text-left px-8 py-2.5 text-xs text-gov-text hover:bg-white hover:text-gov-accent border-b border-gray-100 transition-colors"
                              >
                                <ChevronRight
                                  size={10}
                                  className="text-gov-accent flex-shrink-0"
                                />
                                {sub.label}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                </>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
