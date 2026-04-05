import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Bell,
  Globe,
  Lock,
  Palette,
  Settings as SettingsIcon,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import { useAuthStore } from "../stores/authStore";

export default function Settings() {
  const { user, updateProfile } = useAuthStore();
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [isDark, setIsDark] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, sms: true, inApp: true });

  const handleSaveProfile = () => {
    updateProfile(profile);
    toast.success("Profile updated successfully");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <PageTitle
        title="Settings"
        subtitle="Manage your profile, security, and preferences"
        icon={<SettingsIcon size={20} />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile */}
          <SectionCard
            title="Profile Information"
            subtitle="Update your personal details"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-medium">Full Name</Label>
                <Input
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  className="mt-1 text-sm"
                  data-ocid="settings.name_input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">Email</Label>
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="mt-1 text-sm"
                  data-ocid="settings.email_input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">Mobile Number</Label>
                <Input
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  className="mt-1 text-sm"
                  data-ocid="settings.phone_input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">Address</Label>
                <Input
                  value={profile.address}
                  onChange={(e) =>
                    setProfile({ ...profile, address: e.target.value })
                  }
                  className="mt-1 text-sm"
                  data-ocid="settings.address_input"
                />
              </div>
            </div>
            <Button
              onClick={handleSaveProfile}
              className="mt-4 bg-gov-accent text-white"
              data-ocid="settings.save_profile_button"
            >
              Save Profile
            </Button>
          </SectionCard>

          {/* Security */}
          <SectionCard
            title="Security"
            subtitle="Manage your password and security settings"
          >
            <div className="space-y-4 max-w-sm">
              <div>
                <Label className="text-xs font-medium">Current Password</Label>
                <Input
                  type="password"
                  placeholder="Enter current password"
                  className="mt-1 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">New Password</Label>
                <Input
                  type="password"
                  placeholder="Enter new password"
                  className="mt-1 text-sm"
                  data-ocid="settings.new_password_input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium">
                  Confirm New Password
                </Label>
                <Input
                  type="password"
                  placeholder="Confirm new password"
                  className="mt-1 text-sm"
                />
              </div>
              <Button
                onClick={() => toast.success("Password changed (mock)")}
                className="bg-gov-teal text-white"
                data-ocid="settings.change_password_button"
              >
                Change Password
              </Button>
            </div>
          </SectionCard>

          {/* Notifications */}
          <SectionCard title="Notification Preferences">
            <div className="space-y-4">
              {[
                {
                  key: "email",
                  label: "Email Notifications",
                  desc: "Receive updates via email",
                },
                {
                  key: "sms",
                  label: "SMS Notifications",
                  desc: "Receive OTP and alerts via SMS",
                },
                {
                  key: "inApp",
                  label: "In-App Notifications",
                  desc: "Show notifications in the portal",
                },
              ].map((n) => (
                <div
                  key={n.key}
                  className="flex items-center justify-between py-2 border-b border-gov-border last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-gov-text">
                      {n.label}
                    </p>
                    <p className="text-xs text-gov-muted">{n.desc}</p>
                  </div>
                  <Switch
                    checked={notifs[n.key as keyof typeof notifs]}
                    onCheckedChange={(v) =>
                      setNotifs({ ...notifs, [n.key]: v })
                    }
                    data-ocid={`settings.${n.key}_switch`}
                  />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          {/* Theme */}
          <SectionCard title="Theme & Display">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gov-text">Dark Mode</p>
                  <p className="text-xs text-gov-muted">Switch to dark theme</p>
                </div>
                <Switch
                  checked={isDark}
                  onCheckedChange={(v) => {
                    setIsDark(v);
                    toast.info("Theme toggle (UI preview only)");
                  }}
                  data-ocid="settings.dark_mode_switch"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gov-text">Language</p>
                  <p className="text-xs text-gov-muted">Interface language</p>
                </div>
                <select
                  className="text-xs border border-gov-border rounded px-2 py-1"
                  data-ocid="settings.language_select"
                >
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>
            </div>
          </SectionCard>

          {/* Account Info */}
          <SectionCard title="Account Information">
            <div className="space-y-2">
              {[
                { l: "User ID", v: user?.id || "N/A" },
                { l: "Role", v: user?.role?.replace("_", " ") || "N/A" },
                { l: "GSTIN", v: user?.gstin || "Not Registered" },
                { l: "Member Since", v: "July 2018" },
              ].map((row) => (
                <div key={row.l} className="flex gap-2">
                  <span className="text-xs text-gov-muted w-24">{row.l}:</span>
                  <span className="text-xs font-medium text-gov-text capitalize">
                    {row.v}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
