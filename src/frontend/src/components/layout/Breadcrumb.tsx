import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

const routeLabels: Record<string, string> = {
  "/": "Home",
  "/dashboard": "Dashboard",
  "/gstin": "GSTIN Management",
  "/business": "Business Profile",
  "/returns": "Returns Filing",
  "/invoices": "Invoice Management",
  "/invoices/new": "New Invoice",
  "/itc": "Input Tax Credit",
  "/payment": "Payment",
  "/ledger": "Ledger",
  "/notices": "Notices & Compliance",
  "/ca-dashboard": "CA Dashboard",
  "/search-taxpayer": "Search Taxpayer",
  "/eway-bill": "e-Way Bill",
  "/registration": "Registration",
  "/reports": "Reports & Analytics",
  "/documents": "Documents",
  "/notifications": "Notifications",
  "/audit-trail": "Audit Trail",
  "/settings": "Settings",
  "/help": "Help & FAQ",
  "/admin": "Admin Panel",
  "/login": "Login",
  "/register": "Register",
  "/refund": "Refund Application",
  "/track-application": "Track Application",
  "/amend-registration": "Amend Registration",
  "/tax-calculator": "GST Tax Calculator",
  "/hsn-search": "HSN/SAC Search",
  "/ims": "Invoice Management System",
  "/gstr9c": "GSTR-9C Reconciliation",
  "/composition": "Composition Scheme",
  "/lut": "Letter of Undertaking (LUT)",
  "/advance-ruling": "Advance Ruling",
  "/bulk-upload": "Bulk Upload",
  "/eway-bill-reports": "e-Way Bill Reports",
  "/rectification": "Rectification & Appeals",
  "/demand-orders": "Demand Orders",
  "/personal-hearing": "Personal Hearing",
  "/communication-center": "Communication Center",
  "/gstin-verification": "GSTIN Verification",
  "/gstr2a": "GSTR-2A",
  "/gstr2b": "GSTR-2B",
  "/gstr6": "GSTR-6 (ISD)",
  "/tds-tcs": "TDS/TCS Compliance",
  "/grievance": "Grievance Redressal",
  "/know-your-supplier": "Know Your Supplier",
  "/gst-media": "GST Media & Videos",
  "/registration-cancellation": "Registration Cancellation",
  "/due-dates": "Due Date Calendar",
  "/acts-rules": "Acts & Rules",
  "/voluntary-payment": "Voluntary Payment (DRC-03)",
  "/match-mismatch": "ITC Match/Mismatch",
  "/gstr10": "GSTR-10 (Final Return)",
  // New routes
  "/gstin-generator": "GSTIN Generator",
  "/gstr7": "GSTR-7 (TDS Return)",
  "/gstr8": "GSTR-8 (TCS Return)",
  "/itc04": "ITC-04 (Job Work)",
  "/pmt09": "PMT-09 (Transfer)",
  "/profile": "User Profile",
};

export default function Breadcrumb() {
  const router = useRouterState();
  const pathname = router.location.pathname;

  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = segments.map((_, idx) => {
    const path = `/${segments.slice(0, idx + 1).join("/")}`;
    return { label: routeLabels[path] || segments[idx], path };
  });

  return (
    <div className="w-full bg-white border-b border-gov-border py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center gap-1 text-xs text-gov-muted">
        <Link to="/" className="flex items-center gap-1 hover:text-gov-accent">
          <Home size={12} />
          <span>Home</span>
        </Link>
        {crumbs.map((crumb, idx) => (
          <div key={crumb.path} className="flex items-center gap-1">
            <ChevronRight size={10} />
            {idx === crumbs.length - 1 ? (
              <span className="text-gov-text font-medium">{crumb.label}</span>
            ) : (
              <Link to={crumb.path} className="hover:text-gov-accent">
                {crumb.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
