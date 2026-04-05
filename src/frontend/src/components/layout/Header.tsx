import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, LogOut, User } from "lucide-react";
import { useAuthStore } from "../../stores/authStore";
import { useNotificationStore } from "../../stores/notificationStore";

export default function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { notifications } = useNotificationStore();
  const unread = notifications.filter((n) => !n.read).length;
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <header
      className="w-full py-2 md:py-3 px-3 md:px-4"
      style={{
        background: "linear-gradient(135deg, #0A2A57 0%, #08234A 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-2 md:gap-4 min-w-0">
          <div
            className="w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center border-2 border-gov-gold flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <span className="text-gov-gold text-xs font-bold text-center leading-tight">
              GST
              <br />
              GOI
            </span>
          </div>
          {/* Desktop: full title */}
          <div className="hidden md:block">
            <div className="text-white text-2xl font-bold tracking-wider">
              <span className="text-gov-gold text-3xl">GST</span>{" "}
              <span className="text-base font-normal text-gray-200">|</span>{" "}
              <span className="text-lg">GOODS AND SERVICES TAX</span>
            </div>
            <div className="text-gray-300 text-xs tracking-widest uppercase">
              GOVERNMENT OF INDIA
            </div>
          </div>
          {/* Mobile: abbreviated title */}
          <div className="block md:hidden">
            <div className="text-white font-bold text-base leading-tight">
              <span className="text-gov-gold">GST</span> Portal
            </div>
            <div className="text-gray-400 text-xs">Govt. of India</div>
          </div>
        </Link>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {isAuthenticated && user ? (
            <>
              <Link
                to="/notifications"
                className="relative text-gray-200 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <Bell size={20} />
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {unread}
                  </span>
                )}
              </Link>
              {/* Clickable user name → profile */}
              <Link
                to="/profile"
                className="flex items-center gap-1 md:gap-2 text-white hover:opacity-80 transition-opacity"
                data-ocid="header.profile_link"
              >
                <User size={16} className="text-gray-300" />
                {/* Only show name on md+ */}
                <div className="hidden md:block text-sm">
                  <div className="font-medium text-gray-100">{user.name}</div>
                  <div className="text-xs text-gray-400 capitalize">
                    {user.role.replace("_", " ")}
                  </div>
                </div>
                <ChevronDown
                  size={14}
                  className="text-gray-400 hidden md:block"
                />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-sm px-2 md:px-3 py-1.5 rounded transition-colors"
                data-ocid="header.logout_button"
              >
                <LogOut size={14} />
                <span className="hidden md:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1 text-white text-sm px-3 md:px-5 py-2 rounded transition-colors font-medium"
                style={{ backgroundColor: "#1E73BE" }}
                data-ocid="header.login_button"
              >
                <User size={14} className="md:hidden" />
                <span className="hidden md:inline">Login</span>
                <span className="md:hidden text-xs">Login</span>
              </Link>
              <Link
                to="/register"
                className="hidden sm:flex items-center bg-white text-gov-navy text-sm px-3 md:px-5 py-2 rounded border border-gov-navy/30 hover:bg-gray-100 transition-colors font-medium"
                data-ocid="header.register_button"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
