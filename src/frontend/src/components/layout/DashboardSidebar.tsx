import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart2,
  Building2,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CreditCard,
  FileText,
  HelpCircle,
  LayoutDashboard,
  List,
  Menu,
  Package,
  Receipt,
  RefreshCw,
  Search,
  Settings,
  Truck,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

type SidebarItem = {
  label: string;
  to?: string;
  icon?: React.ReactNode;
  children?: { label: string; to: string }[];
};

const sidebarSections: SidebarItem[] = [
  {
    label: "My Dashboard",
    to: "/dashboard",
    icon: <LayoutDashboard size={15} />,
  },
  {
    label: "Returns",
    icon: <FileText size={15} />,
    children: [
      { label: "File Returns (GSTR-1/3B)", to: "/returns" },
      { label: "GSTR-2A", to: "/gstr2a" },
      { label: "GSTR-2B", to: "/gstr2b" },
      { label: "GSTR-6 (ISD)", to: "/gstr6" },
      { label: "GSTR-7 (TDS Return)", to: "/gstr7" },
      { label: "GSTR-8 (TCS Return)", to: "/gstr8" },
      { label: "GSTR-9C (Reconciliation)", to: "/gstr9c" },
      { label: "GSTR-10 (Final)", to: "/gstr10" },
      { label: "Track Return Status", to: "/track-application" },
    ],
  },
  {
    label: "Invoices",
    icon: <Receipt size={15} />,
    children: [
      { label: "Invoice Management", to: "/invoices" },
      { label: "New Invoice", to: "/invoices/new" },
      { label: "IMS (Invoice Mgmt System)", to: "/ims" },
      { label: "Bulk Upload", to: "/bulk-upload" },
    ],
  },
  {
    label: "Payments",
    icon: <CreditCard size={15} />,
    children: [
      { label: "Create Challan", to: "/payment" },
      { label: "Electronic Ledger", to: "/ledger" },
      { label: "Voluntary Payment (DRC-03)", to: "/voluntary-payment" },
      { label: "PMT-09 (Transfer)", to: "/pmt09" },
      { label: "TDS/TCS Compliance", to: "/tds-tcs" },
    ],
  },
  {
    label: "ITC Management",
    icon: <BarChart2 size={15} />,
    children: [
      { label: "ITC Ledger", to: "/itc" },
      { label: "ITC Match/Mismatch", to: "/match-mismatch" },
      { label: "ITC-04 (Job Work)", to: "/itc04" },
      { label: "Know Your Supplier", to: "/know-your-supplier" },
    ],
  },
  {
    label: "Registration",
    icon: <Building2 size={15} />,
    children: [
      { label: "New Registration", to: "/registration" },
      { label: "Amend Registration", to: "/amend-registration" },
      { label: "Cancel Registration", to: "/registration-cancellation" },
      { label: "Composition Scheme", to: "/composition" },
      { label: "LUT (Exporters)", to: "/lut" },
    ],
  },
  {
    label: "e-Way Bill",
    icon: <Truck size={15} />,
    children: [
      { label: "Generate e-Way Bill", to: "/eway-bill" },
      { label: "e-Way Bill Reports", to: "/eway-bill-reports" },
    ],
  },
  {
    label: "Services",
    icon: <Package size={15} />,
    children: [
      { label: "Refund Application", to: "/refund" },
      { label: "Advance Ruling", to: "/advance-ruling" },
      { label: "Demand Orders", to: "/demand-orders" },
      { label: "Notices & Communication", to: "/notices" },
      { label: "Rectification & Appeals", to: "/rectification" },
      { label: "Personal Hearing", to: "/personal-hearing" },
    ],
  },
  {
    label: "Reports",
    icon: <List size={15} />,
    children: [
      { label: "Reports & Analytics", to: "/reports" },
      { label: "Audit Trail", to: "/audit-trail" },
      { label: "Documents", to: "/documents" },
    ],
  },
  {
    label: "User Services",
    icon: <Search size={15} />,
    children: [
      { label: "GSTIN Generator", to: "/gstin-generator" },
      { label: "Search Taxpayer", to: "/search-taxpayer" },
      { label: "Tax Calculator", to: "/tax-calculator" },
      { label: "HSN/SAC Search", to: "/hsn-search" },
    ],
  },
  {
    label: "My Account",
    icon: <User size={15} />,
    children: [
      { label: "User Profile", to: "/profile" },
      { label: "Business Profile", to: "/business" },
      { label: "GSTIN Management", to: "/gstin" },
      { label: "Settings", to: "/settings" },
    ],
  },
  {
    label: "Calculators",
    icon: <Calculator size={15} />,
    children: [
      { label: "GST Tax Calculator", to: "/tax-calculator" },
      { label: "Due Date Calendar", to: "/due-dates" },
    ],
  },
  {
    label: "Help",
    icon: <HelpCircle size={15} />,
    children: [
      { label: "Help & FAQs", to: "/help" },
      { label: "Grievance Redressal", to: "/grievance" },
      { label: "Communication Center", to: "/communication-center" },
    ],
  },
];

interface DashboardSidebarProps {
  children: React.ReactNode;
}

export default function DashboardSidebar({ children }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "Returns",
    "Payments",
  ]);
  const router = useRouterState();
  const pathname = router.location.pathname;

  const toggleSection = (label: string) => {
    setExpandedSections((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label],
    );
  };

  const isActive = (to: string) => pathname === to;

  const SidebarContent = () => (
    <nav className="flex-1 overflow-y-auto py-1">
      {sidebarSections.map((section) => (
        <div key={section.label}>
          {section.to ? (
            // Direct link
            <Link
              to={section.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold border-b border-gov-border/50 transition-colors ${
                isActive(section.to)
                  ? "bg-gov-accent text-white"
                  : "text-gov-navy hover:bg-gov-light"
              }`}
              data-ocid={`sidebar.${section.label.toLowerCase().replace(/ /g, "_")}.link`}
            >
              {section.icon}
              <span>{section.label}</span>
            </Link>
          ) : (
            // Expandable section
            <>
              <button
                type="button"
                onClick={() => toggleSection(section.label)}
                className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gov-navy hover:bg-gov-light border-b border-gov-border/50 transition-colors"
                data-ocid={`sidebar.${section.label.toLowerCase().replace(/ /g, "_")}.toggle`}
              >
                <span className="flex items-center gap-2">
                  {section.icon}
                  {section.label}
                </span>
                {expandedSections.includes(section.label) ? (
                  <ChevronUp size={12} />
                ) : (
                  <ChevronDown size={12} />
                )}
              </button>
              {expandedSections.includes(section.label) &&
                section.children?.map((child) => (
                  <Link
                    key={child.to}
                    to={child.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center pl-8 pr-3 py-1.5 text-xs border-b border-gov-border/30 transition-colors ${
                      isActive(child.to)
                        ? "bg-gov-accent/10 text-gov-accent font-semibold border-l-2 border-gov-accent"
                        : "text-gov-text hover:bg-gov-light hover:text-gov-accent"
                    }`}
                    data-ocid={`sidebar.${child.label
                      .toLowerCase()
                      .replace(/ /g, "_")
                      .replace(/[^a-z0-9_]/g, "")}.link`}
                  >
                    <RefreshCw
                      size={10}
                      className="mr-1.5 flex-shrink-0 text-gov-muted"
                    />
                    {child.label}
                  </Link>
                ))}
            </>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex flex-1 min-h-0">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
          onKeyDown={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-2xl transform transition-transform duration-300 md:hidden flex flex-col ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-ocid="sidebar.panel"
      >
        <div className="flex items-center justify-between px-3 py-2.5 bg-gov-navy text-white">
          <span className="font-bold text-sm">Dashboard Menu</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-1 rounded hover:bg-white/10"
            data-ocid="sidebar.close_button"
          >
            <X size={18} />
          </button>
        </div>
        <SidebarContent />
        <div className="p-2 border-t border-gov-border">
          <Link
            to="/settings"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-2 py-1.5 text-xs text-gov-muted hover:text-gov-accent hover:bg-gov-light rounded transition-colors"
          >
            <Settings size={12} />
            <span>Settings</span>
          </Link>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-shrink-0 bg-white border-r border-gov-border flex-col transition-all duration-200 ${
          collapsed ? "w-10" : "w-56"
        }`}
        style={{ minHeight: "calc(100vh - 160px)" }}
        data-ocid="sidebar.panel"
      >
        {/* Toggle Button */}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full h-9 border-b border-gov-border bg-gov-navy text-white hover:bg-gov-blue transition-colors text-xs"
          data-ocid="sidebar.toggle"
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <>
              <ChevronLeft size={14} />
              <span className="ml-1 text-xs font-medium">Collapse</span>
            </>
          )}
        </button>

        {!collapsed && <SidebarContent />}

        {!collapsed && (
          <div className="p-2 border-t border-gov-border">
            <Link
              to="/settings"
              className="flex items-center gap-2 px-2 py-1.5 text-xs text-gov-muted hover:text-gov-accent hover:bg-gov-light rounded transition-colors"
            >
              <Settings size={12} />
              <span>Settings</span>
            </Link>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 overflow-auto">
        {/* Mobile Menu Trigger — visible only on mobile */}
        <div className="flex md:hidden items-center gap-2 px-3 py-2 bg-white border-b border-gov-border">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 text-gov-navy text-sm font-medium hover:bg-gov-light px-2 py-1.5 rounded transition-colors"
            data-ocid="sidebar.open_modal_button"
          >
            <Menu size={18} />
            Menu
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
