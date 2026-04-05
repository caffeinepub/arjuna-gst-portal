import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Eye,
  EyeOff,
  Key,
  Plus,
  Save,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import SectionCard from "../components/common/SectionCard";
import StatusBadge from "../components/common/StatusBadge";
import { useAuthStore } from "../stores/authStore";

export default function UserProfilePage() {
  const { user, updateProfile } = useAuthStore();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    businessName: user?.businessName || "",
    designation: "",
  });

  const [gstins, setGstins] = useState<string[]>(
    user?.gstin ? [user.gstin, "27AAECM4712A1Z2"] : ["07AABCU9603R1ZX"],
  );
  const [newGSTIN, setNewGSTIN] = useState("");

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [mobileForm, setMobileForm] = useState({
    mobile: user?.phone || "",
    otp: "",
    otpSent: false,
  });

  const [dscFile, setDscFile] = useState<File | null>(null);
  const [dscExpiry, setDscExpiry] = useState("2025-12-31");
  const [dscPassword, setDscPassword] = useState("");

  const [authSignatory, setAuthSignatory] = useState({
    name: "Ramesh Kumar",
    designation: "Director",
    pan: "AABCU9603R",
    mobile: "9876543210",
    email: "ramesh.kumar@example.com",
    aadhaar: "XXXX XXXX 1234",
  });

  const handleSaveProfile = () => {
    updateProfile({
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      address: profileForm.address,
      businessName: profileForm.businessName,
    });
    toast.success("Profile updated successfully!");
  };

  const handleAddGSTIN = () => {
    if (!newGSTIN || newGSTIN.length !== 15) {
      toast.error("Enter a valid 15-character GSTIN");
      return;
    }
    if (gstins.includes(newGSTIN.toUpperCase())) {
      toast.error("GSTIN already added");
      return;
    }
    setGstins((prev) => [...prev, newGSTIN.toUpperCase()]);
    setNewGSTIN("");
    toast.success("GSTIN added successfully");
  };

  const handleRemoveGSTIN = (g: string) => {
    if (gstins.length <= 1) {
      toast.error("At least one GSTIN is required");
      return;
    }
    setGstins((prev) => prev.filter((x) => x !== g));
    toast.success("GSTIN removed");
  };

  const handleChangePassword = () => {
    if (!passwordForm.oldPassword) {
      toast.error("Enter current password");
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    toast.success("Password changed successfully!");
  };

  const handleSendOTP = () => {
    if (!/^[0-9]{10}$/.test(mobileForm.mobile)) {
      toast.error("Enter valid 10-digit mobile number");
      return;
    }
    setMobileForm((prev) => ({ ...prev, otpSent: true }));
    toast.success("OTP sent to mobile (Demo: 123456)");
  };

  const handleVerifyMobile = () => {
    if (mobileForm.otp !== "123456") {
      toast.error("Invalid OTP");
      return;
    }
    updateProfile({ phone: mobileForm.mobile });
    setMobileForm({ mobile: mobileForm.mobile, otp: "", otpSent: false });
    toast.success("Mobile number updated successfully!");
  };

  const handleDSCUpload = () => {
    if (!dscFile) {
      toast.error("Select a DSC file");
      return;
    }
    if (!dscPassword) {
      toast.error("Enter DSC password");
      return;
    }
    toast.success(`DSC '${dscFile.name}' uploaded successfully (demo)`);
  };

  const handleSaveAuthSignatory = () => {
    toast.success("Authorized Signatory details saved!");
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-gov-muted">Please login to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageTitle
        title="User Profile"
        subtitle="Manage your account details, security, and GSTIN information"
      />

      {/* Profile Header */}
      <div className="mb-6 bg-white border border-gov-border rounded-sm p-4 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gov-navy flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
          {user.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-gov-navy">{user.name}</p>
          <p className="text-xs text-gov-muted">{user.email}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-xs text-gov-teal">
              {user.gstin}
            </span>
            <StatusBadge status="Active" size="sm" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="bg-gov-light border border-gov-border rounded-none mb-4">
          <TabsTrigger
            value="profile"
            className="text-xs"
            data-ocid="profile.profile.tab"
          >
            <User size={12} className="mr-1" /> Profile
          </TabsTrigger>
          <TabsTrigger
            value="gstin"
            className="text-xs"
            data-ocid="profile.gstin.tab"
          >
            GSTIN Management
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="text-xs"
            data-ocid="profile.security.tab"
          >
            <Key size={12} className="mr-1" /> Security
          </TabsTrigger>
          <TabsTrigger
            value="dsc"
            className="text-xs"
            data-ocid="profile.dsc.tab"
          >
            <ShieldCheck size={12} className="mr-1" /> DSC Management
          </TabsTrigger>
          <TabsTrigger
            value="signatory"
            className="text-xs"
            data-ocid="profile.signatory.tab"
          >
            Authorized Signatory
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <SectionCard title="Personal & Business Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Full Name *
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, name: e.target.value }))
                  }
                  data-ocid="profile.name.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Email Address *
                </Label>
                <Input
                  type="email"
                  className="mt-1 text-xs h-8"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, email: e.target.value }))
                  }
                  data-ocid="profile.email.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Mobile Number
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  data-ocid="profile.phone.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Designation
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={profileForm.designation}
                  onChange={(e) =>
                    setProfileForm((p) => ({
                      ...p,
                      designation: e.target.value,
                    }))
                  }
                  placeholder="e.g. Proprietor, Director"
                  data-ocid="profile.designation.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Business / Trade Name
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={profileForm.businessName}
                  onChange={(e) =>
                    setProfileForm((p) => ({
                      ...p,
                      businessName: e.target.value,
                    }))
                  }
                  placeholder="Enter business name"
                  data-ocid="profile.business_name.input"
                />
              </div>
              <div className="md:col-span-2">
                <Label className="text-xs font-medium text-gov-text">
                  Address
                </Label>
                <Textarea
                  className="mt-1 text-xs"
                  value={profileForm.address}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, address: e.target.value }))
                  }
                  placeholder="Full address"
                  rows={2}
                  data-ocid="profile.address.textarea"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button
                onClick={handleSaveProfile}
                className="bg-gov-accent hover:bg-gov-blue text-white text-xs h-8"
                data-ocid="profile.save.button"
              >
                <Save size={13} className="mr-1.5" /> Save Profile
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* GSTIN Tab */}
        <TabsContent value="gstin">
          <SectionCard title="Linked GSTINs">
            <div className="space-y-2 mb-4">
              {gstins.map((g, idx) => (
                <div
                  key={g}
                  className="flex items-center justify-between p-2 bg-gov-light border border-gov-border rounded text-xs"
                  data-ocid={`profile.gstin.item.${idx + 1}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-medium tracking-wider">
                      {g}
                    </span>
                    <StatusBadge status="Active" size="sm" />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveGSTIN(g)}
                    className="text-red-600 hover:text-red-800 p-0.5"
                    data-ocid={`profile.gstin.delete_button.${idx + 1}`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Label className="text-xs font-medium text-gov-text">
                  Add New GSTIN
                </Label>
                <Input
                  className="mt-1 text-xs h-8 font-mono uppercase"
                  value={newGSTIN}
                  onChange={(e) => setNewGSTIN(e.target.value.toUpperCase())}
                  maxLength={15}
                  placeholder="07AABCU9603R1ZX"
                  data-ocid="profile.add_gstin.input"
                />
              </div>
              <Button
                onClick={handleAddGSTIN}
                className="bg-gov-accent text-white text-xs h-8"
                data-ocid="profile.add_gstin.button"
              >
                <Plus size={13} className="mr-1" /> Add
              </Button>
            </div>
          </SectionCard>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SectionCard title="Change Password">
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    Current Password
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      type={showOld ? "text" : "password"}
                      className="text-xs h-8 pr-8"
                      value={passwordForm.oldPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          oldPassword: e.target.value,
                        }))
                      }
                      data-ocid="profile.old_password.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOld(!showOld)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gov-muted"
                    >
                      {showOld ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    New Password
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      type={showNew ? "text" : "password"}
                      className="text-xs h-8 pr-8"
                      value={passwordForm.newPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          newPassword: e.target.value,
                        }))
                      }
                      data-ocid="profile.new_password.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gov-muted"
                    >
                      {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                  <p className="text-xs text-gov-muted mt-0.5">
                    Minimum 8 characters
                  </p>
                </div>
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    Confirm New Password
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      type={showConfirm ? "text" : "password"}
                      className="text-xs h-8 pr-8"
                      value={passwordForm.confirmPassword}
                      onChange={(e) =>
                        setPasswordForm((p) => ({
                          ...p,
                          confirmPassword: e.target.value,
                        }))
                      }
                      data-ocid="profile.confirm_password.input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gov-muted"
                    >
                      {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <Button
                  onClick={handleChangePassword}
                  className="w-full bg-gov-accent text-white text-xs h-8"
                  data-ocid="profile.change_password.button"
                >
                  Change Password
                </Button>
              </div>
            </SectionCard>

            <SectionCard title="Change Mobile Number">
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-gov-text">
                    New Mobile Number
                  </Label>
                  <Input
                    className="mt-1 text-xs h-8"
                    value={mobileForm.mobile}
                    onChange={(e) =>
                      setMobileForm((p) => ({ ...p, mobile: e.target.value }))
                    }
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    data-ocid="profile.new_mobile.input"
                  />
                </div>
                {mobileForm.otpSent && (
                  <div>
                    <Label className="text-xs font-medium text-gov-text">
                      Enter OTP (Demo: 123456)
                    </Label>
                    <Input
                      className="mt-1 text-xs h-8 font-mono tracking-widest"
                      value={mobileForm.otp}
                      onChange={(e) =>
                        setMobileForm((p) => ({ ...p, otp: e.target.value }))
                      }
                      maxLength={6}
                      data-ocid="profile.mobile_otp.input"
                    />
                  </div>
                )}
                <div className="flex gap-2">
                  <Button
                    onClick={handleSendOTP}
                    variant="outline"
                    className="flex-1 text-xs h-8 border-gov-border"
                    data-ocid="profile.send_otp.button"
                  >
                    Send OTP
                  </Button>
                  {mobileForm.otpSent && (
                    <Button
                      onClick={handleVerifyMobile}
                      className="flex-1 bg-gov-accent text-white text-xs h-8"
                      data-ocid="profile.verify_mobile.button"
                    >
                      Verify & Update
                    </Button>
                  )}
                </div>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        {/* DSC Tab */}
        <TabsContent value="dsc">
          <SectionCard title="Digital Signature Certificate (DSC) Management">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="bg-gov-light border border-gov-border rounded p-4 mb-4">
                  <h4 className="text-xs font-semibold text-gov-navy mb-2">
                    Current DSC Status
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gov-muted">DSC Holder Name:</span>
                      <span className="font-medium">{user.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gov-muted">DSC Type:</span>
                      <span className="font-medium">Class 3 Token</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gov-muted">Expiry Date:</span>
                      <span className="font-medium text-amber-700">
                        {dscExpiry}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gov-muted">Status:</span>
                      <StatusBadge status="Active" size="sm" />
                    </div>
                  </div>
                </div>

                <h4 className="text-xs font-semibold text-gov-navy mb-3">
                  Upload New DSC
                </h4>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs font-medium text-gov-text">
                      DSC File (.pfx / .p12)
                    </Label>
                    <input
                      type="file"
                      accept=".pfx,.p12,.cer"
                      className="mt-1 w-full text-xs"
                      onChange={(e) => setDscFile(e.target.files?.[0] || null)}
                      data-ocid="profile.dsc.upload_button"
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-gov-text">
                      DSC Expiry Date
                    </Label>
                    <Input
                      type="date"
                      className="mt-1 text-xs h-8"
                      value={dscExpiry}
                      onChange={(e) => setDscExpiry(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-gov-text">
                      DSC Password
                    </Label>
                    <Input
                      type="password"
                      className="mt-1 text-xs h-8"
                      value={dscPassword}
                      onChange={(e) => setDscPassword(e.target.value)}
                      placeholder="Enter DSC password"
                      data-ocid="profile.dsc_password.input"
                    />
                  </div>
                  <Button
                    onClick={handleDSCUpload}
                    className="w-full bg-gov-accent text-white text-xs h-8"
                    data-ocid="profile.upload_dsc.button"
                  >
                    Upload & Register DSC
                  </Button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded p-4 text-xs text-blue-800 space-y-2">
                <h4 className="font-semibold">DSC Requirements:</h4>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span> DSC must be Class 2 or
                    Class 3 issued by CCA approved Certifying Authority
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span> PAN embedded in DSC
                    must match GSTIN's PAN
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span> DSC is required for
                    filing annual returns and refund applications
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">•</span> Renew DSC 30 days
                    before expiry to avoid disruption
                  </li>
                </ul>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        {/* Authorized Signatory Tab */}
        <TabsContent value="signatory">
          <SectionCard title="Primary Authorized Signatory">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Name of Authorized Signatory *
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={authSignatory.name}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({ ...p, name: e.target.value }))
                  }
                  data-ocid="profile.auth_name.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Designation *
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={authSignatory.designation}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({
                      ...p,
                      designation: e.target.value,
                    }))
                  }
                  data-ocid="profile.auth_designation.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  PAN *
                </Label>
                <Input
                  className="mt-1 text-xs h-8 font-mono uppercase"
                  value={authSignatory.pan}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({
                      ...p,
                      pan: e.target.value.toUpperCase(),
                    }))
                  }
                  maxLength={10}
                  data-ocid="profile.auth_pan.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Mobile Number *
                </Label>
                <Input
                  className="mt-1 text-xs h-8"
                  value={authSignatory.mobile}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({ ...p, mobile: e.target.value }))
                  }
                  maxLength={10}
                  data-ocid="profile.auth_mobile.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Email Address
                </Label>
                <Input
                  type="email"
                  className="mt-1 text-xs h-8"
                  value={authSignatory.email}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({ ...p, email: e.target.value }))
                  }
                  data-ocid="profile.auth_email.input"
                />
              </div>
              <div>
                <Label className="text-xs font-medium text-gov-text">
                  Aadhaar (Last 4 digits)
                </Label>
                <Input
                  className="mt-1 text-xs h-8 font-mono"
                  value={authSignatory.aadhaar}
                  onChange={(e) =>
                    setAuthSignatory((p) => ({ ...p, aadhaar: e.target.value }))
                  }
                  placeholder="XXXX XXXX 1234"
                  data-ocid="profile.auth_aadhaar.input"
                />
              </div>
            </div>
            <div className="mt-4">
              <Button
                onClick={handleSaveAuthSignatory}
                className="bg-gov-accent text-white text-xs h-8"
                data-ocid="profile.save_signatory.button"
              >
                <Save size={13} className="mr-1.5" /> Save Authorized Signatory
              </Button>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
