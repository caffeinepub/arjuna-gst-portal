import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { GSTRole } from "../backend";
import SectionCard from "../components/common/SectionCard";
import { useAuthStore } from "../stores/authStore";

type Step = "details" | "otp" | "done";

export default function Register() {
  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: GSTRole.taxpayer,
    password: "",
  });
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email";
    if (!/^[0-9]{10}$/.test(form.phone))
      errs.phone = "Enter valid 10-digit phone";
    if (form.password.length < 8)
      errs.password = "Password must be at least 8 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendOtp = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setStep("otp");
      setLoading(false);
      toast.success(`OTP sent to ${form.phone} (Demo: ${code})`);
    }, 800);
  };

  const handleVerifyOtp = () => {
    if (otp !== generatedOtp) {
      toast.error("Invalid OTP");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const user = { id: Date.now().toString(), ...form };
      login(user);
      toast.success("Registration successful! Welcome!");
      setLoading(false);
      setStep("done");
      setTimeout(() => navigate({ to: "/dashboard" }), 1500);
    }, 800);
  };

  const Field = ({
    id,
    label,
    type = "text",
    value,
    onChange,
    placeholder,
  }: {
    id: string;
    label: string;
    type?: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
  }) => (
    <div>
      <Label htmlFor={id} className="text-sm font-medium text-gov-text">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1"
        data-ocid={`register.${id}_input`}
      />
      {errors[id] && (
        <p
          className="text-red-600 text-xs mt-1"
          data-ocid={`register.${id}_error`}
        >
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SectionCard
            title="New User Registration"
            subtitle="Create your GST portal account"
          >
            {step === "details" && (
              <div className="max-w-md space-y-4">
                <Field
                  id="name"
                  label="Full Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="As per PAN"
                />
                <Field
                  id="email"
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="your@email.com"
                />
                <Field
                  id="phone"
                  label="Mobile Number"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                  placeholder="10-digit mobile"
                />
                <div>
                  <Label className="text-sm font-medium text-gov-text">
                    User Type
                  </Label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { value: GSTRole.taxpayer, label: "Taxpayer" },
                      {
                        value: GSTRole.chartered_accountant,
                        label: "CA / Tax Practitioner",
                      },
                      { value: GSTRole.admin, label: "Tax Official" },
                    ].map((r) => (
                      <label
                        key={r.value}
                        className={`flex items-center gap-2 p-2 border rounded cursor-pointer text-xs transition-colors ${form.role === r.value ? "border-gov-accent bg-blue-50" : "border-gov-border hover:bg-gov-light"}`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={r.value}
                          checked={form.role === r.value}
                          onChange={() => setForm({ ...form, role: r.value })}
                          className="text-gov-accent"
                        />
                        {r.label}
                      </label>
                    ))}
                  </div>
                </div>
                <Field
                  id="password"
                  label="Password"
                  type="password"
                  value={form.password}
                  onChange={(v) => setForm({ ...form, password: v })}
                  placeholder="Min 8 characters"
                />
                <Button
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="w-full bg-gov-accent hover:bg-gov-blue text-white"
                  data-ocid="register.submit_button"
                >
                  {loading ? "Processing..." : "Proceed to OTP Verification"}
                </Button>
                <p className="text-xs text-gov-muted">
                  Already have an account?{" "}
                  <Link to="/login" className="text-gov-accent hover:underline">
                    Login here
                  </Link>
                </p>
              </div>
            )}

            {step === "otp" && (
              <div className="max-w-md space-y-4">
                <div className="bg-green-50 border border-green-200 rounded p-3">
                  <p className="text-sm text-green-700">
                    OTP sent to <strong>{form.phone}</strong>
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Demo OTP:{" "}
                    <strong className="font-mono text-lg">
                      {generatedOtp}
                    </strong>
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gov-text">
                    Enter OTP
                  </Label>
                  <Input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-digit OTP"
                    maxLength={6}
                    className="mt-1"
                    data-ocid="register.otp_input"
                  />
                </div>
                <Button
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full bg-gov-accent hover:bg-gov-blue text-white"
                  data-ocid="register.verify_button"
                >
                  {loading ? "Verifying..." : "Verify & Register"}
                </Button>
              </div>
            )}

            {step === "done" && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-3xl">✓</span>
                </div>
                <h3 className="text-lg font-bold text-gov-navy mb-2">
                  Registration Successful!
                </h3>
                <p className="text-sm text-gov-muted">
                  Redirecting to your dashboard...
                </p>
              </div>
            )}
          </SectionCard>
        </div>

        <div>
          <SectionCard title="Registration Guidelines">
            <ul className="text-xs text-gov-text space-y-2">
              <li>
                <span className="text-gov-teal font-bold">•</span> Use your
                legal name as per PAN
              </li>
              <li>
                <span className="text-gov-teal font-bold">•</span> Mobile number
                must be active
              </li>
              <li>
                <span className="text-gov-teal font-bold">•</span> Keep Aadhaar
                and PAN ready
              </li>
              <li>
                <span className="text-gov-teal font-bold">•</span> This is a
                demo portal only
              </li>
            </ul>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
