import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Lock, RefreshCw, Smartphone, User } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { GSTRole } from "../backend";
import SectionCard from "../components/common/SectionCard";
import { useAuditStore } from "../stores/auditStore";
import { useAuthStore } from "../stores/authStore";

const DEMO_ACCOUNTS = [
  {
    name: "Ramesh Kumar Sharma",
    phone: "9876543210",
    username: "ramesh.sharma",
    password: "password123",
    role: GSTRole.taxpayer,
    gstin: "07AABCU9603R1ZX",
    email: "ramesh.sharma@example.com",
  },
  {
    name: "Priya Mehta (CA)",
    phone: "9845678901",
    username: "priya.mehta",
    password: "capassword1",
    role: GSTRole.chartered_accountant,
    gstin: "27AAECM4712A1Z2",
    email: "priya.mehta@caoffice.com",
  },
  {
    name: "Admin User",
    phone: "9000000001",
    username: "admin",
    password: "adminpass1",
    role: GSTRole.admin,
    gstin: "",
    email: "admin@gst.gov.in",
  },
];

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateCaptcha(): string {
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)];
  }
  return result;
}

export default function Login() {
  // --- Username/Password tab state ---
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState(() => generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [pwError, setPwError] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  // --- OTP tab state ---
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");

  const { login } = useAuthStore();
  const { addLog } = useAuditStore();
  const navigate = useNavigate();

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  }, []);

  const doLogin = (account: (typeof DEMO_ACCOUNTS)[0], method: string) => {
    const user = {
      id: Date.now().toString(),
      name: account.name,
      email: account.email,
      phone: account.phone,
      gstin: account.gstin,
      role: account.role,
    };
    login(user);
    addLog({
      user: user.name,
      action: "LOGIN",
      entity: "User Session",
      details: `Login via ${method}`,
    });
    toast.success(`Welcome back, ${user.name}!`);
    if (account.role === GSTRole.admin) navigate({ to: "/admin" });
    else if (account.role === GSTRole.chartered_accountant)
      navigate({ to: "/ca-dashboard" });
    else navigate({ to: "/dashboard" });
  };

  // --- Username/Password submit ---
  const handlePasswordLogin = () => {
    setPwError("");
    if (!username.trim()) {
      setPwError("Username is required");
      return;
    }
    if (password.length < 8) {
      setPwError("Password must be at least 8 characters");
      return;
    }
    if (captchaInput.toUpperCase() !== captcha) {
      setPwError("Invalid CAPTCHA. Please try again.");
      refreshCaptcha();
      return;
    }
    setPwLoading(true);
    setTimeout(() => {
      const account =
        DEMO_ACCOUNTS.find(
          (a) => a.username === username.toLowerCase() || a.email === username,
        ) || DEMO_ACCOUNTS[0];
      setPwLoading(false);
      doLogin(account, "Username/Password");
    }, 900);
  };

  const handleDemoPasswordLogin = (account: (typeof DEMO_ACCOUNTS)[0]) => {
    setUsername(account.username);
    setPassword(account.password);
    setCaptchaInput(captcha); // auto-fill captcha
    toast.info(
      `Demo: username=${account.username}, password=${account.password}`,
    );
  };

  // --- OTP submit ---
  const handleSendOtp = () => {
    if (!/^[0-9]{10}$/.test(phone)) {
      setOtpError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setOtpError("");
    setOtpLoading(true);
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setStep("otp");
      setOtpLoading(false);
      toast.success(`OTP sent to ${phone} (Demo: ${code})`);
    }, 900);
  };

  const handleVerifyOtp = () => {
    if (otp !== generatedOtp) {
      setOtpError("Invalid OTP. Please try again.");
      return;
    }
    setOtpLoading(true);
    setTimeout(() => {
      const account =
        DEMO_ACCOUNTS.find((a) => a.phone === phone) || DEMO_ACCOUNTS[0];
      setOtpLoading(false);
      doLogin(account, `OTP from ${phone}`);
    }, 900);
  };

  const handleDemoOtpLogin = (account: (typeof DEMO_ACCOUNTS)[0]) => {
    setPhone(account.phone);
    const code = "123456";
    setGeneratedOtp(code);
    setStep("otp");
    setOtp(code);
    toast.info(`Demo OTP: ${code}`);
  };

  const handleForgotPassword = () => {
    toast.info("Password reset link sent to your registered email (demo)");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SectionCard
            title="Taxpayer Login"
            subtitle="Login to access your GST Portal account"
          >
            <div className="max-w-md">
              <Tabs defaultValue="password">
                <TabsList className="w-full bg-gov-light border border-gov-border rounded-none mb-4">
                  <TabsTrigger
                    value="password"
                    className="flex-1 text-xs"
                    data-ocid="login.password.tab"
                  >
                    <Lock size={12} className="mr-1" /> Username & Password
                  </TabsTrigger>
                  <TabsTrigger
                    value="otp"
                    className="flex-1 text-xs"
                    data-ocid="login.otp.tab"
                  >
                    <Smartphone size={12} className="mr-1" /> Login with OTP
                  </TabsTrigger>
                </TabsList>

                {/* USERNAME / PASSWORD TAB */}
                <TabsContent value="password">
                  <div className="space-y-4">
                    <div>
                      <Label
                        htmlFor="username"
                        className="text-gov-text text-xs font-medium"
                      >
                        Username / GSTIN / PAN *
                      </Label>
                      <div className="relative mt-1">
                        <User
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-muted"
                        />
                        <Input
                          id="username"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Enter username or GSTIN"
                          className="pl-9 text-xs h-9"
                          data-ocid="login.username.input"
                        />
                      </div>
                    </div>
                    <div>
                      <Label
                        htmlFor="password"
                        className="text-gov-text text-xs font-medium"
                      >
                        Password *
                      </Label>
                      <div className="relative mt-1">
                        <Lock
                          size={15}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-muted"
                        />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter password (min 8 chars)"
                          className="pl-9 pr-9 text-xs h-9"
                          data-ocid="login.password.input"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gov-muted"
                        >
                          {showPassword ? (
                            <EyeOff size={15} />
                          ) : (
                            <Eye size={15} />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* CAPTCHA */}
                    <div>
                      <Label className="text-gov-text text-xs font-medium">
                        CAPTCHA *
                      </Label>
                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className="flex items-center justify-center w-32 h-9 bg-gray-100 border border-gov-border rounded select-none"
                          style={{
                            fontFamily: "monospace",
                            fontSize: "18px",
                            letterSpacing: "6px",
                            color: "#0A2A57",
                            textDecoration: "line-through",
                            fontWeight: "bold",
                            userSelect: "none",
                          }}
                        >
                          {captcha}
                        </div>
                        <button
                          type="button"
                          onClick={refreshCaptcha}
                          className="text-gov-muted hover:text-gov-accent transition-colors"
                          title="Refresh CAPTCHA"
                          data-ocid="login.refresh_captcha.button"
                        >
                          <RefreshCw size={16} />
                        </button>
                        <Input
                          value={captchaInput}
                          onChange={(e) =>
                            setCaptchaInput(e.target.value.toUpperCase())
                          }
                          placeholder="Enter CAPTCHA"
                          className="flex-1 text-xs h-9 font-mono tracking-widest"
                          maxLength={6}
                          data-ocid="login.captcha.input"
                        />
                      </div>
                    </div>

                    {pwError && (
                      <p
                        className="text-red-600 text-xs"
                        data-ocid="login.pw.error_state"
                      >
                        {pwError}
                      </p>
                    )}

                    <Button
                      onClick={handlePasswordLogin}
                      disabled={pwLoading}
                      className="w-full bg-gov-accent hover:bg-gov-blue text-white text-xs h-9"
                      data-ocid="login.submit_button"
                    >
                      {pwLoading ? "Verifying..." : "Login"}
                    </Button>

                    <div className="flex justify-between text-xs">
                      <Link
                        to="/register"
                        className="text-gov-accent hover:underline"
                        data-ocid="login.first_time.link"
                      >
                        First time login? Register here
                      </Link>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          className="text-gov-muted hover:text-gov-accent hover:underline"
                          data-ocid="login.forgot_username.link"
                        >
                          Forgot Username
                        </button>
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          className="text-gov-muted hover:text-gov-accent hover:underline"
                          data-ocid="login.forgot_password.link"
                        >
                          Forgot Password
                        </button>
                      </div>
                    </div>

                    {/* Demo Login Buttons */}
                    <div className="border-t border-gov-border pt-4">
                      <p className="text-xs text-gov-muted mb-2 font-medium">
                        Quick Demo Login:
                      </p>
                      <div className="space-y-2">
                        {DEMO_ACCOUNTS.map((acc) => (
                          <button
                            type="button"
                            key={acc.username}
                            onClick={() => handleDemoPasswordLogin(acc)}
                            className="w-full text-left text-xs p-2 border border-gov-border rounded hover:bg-gov-light transition-colors"
                          >
                            <span className="font-medium text-gov-navy">
                              {acc.name}
                            </span>
                            <span className="text-gov-muted ml-2">
                              ({acc.username})
                            </span>
                            <span className="ml-2 text-xs bg-blue-50 text-blue-700 px-1.5 rounded capitalize">
                              {acc.role.replace("_", " ")}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* OTP TAB */}
                <TabsContent value="otp">
                  {step === "phone" ? (
                    <div className="space-y-4">
                      <div>
                        <Label
                          htmlFor="phone"
                          className="text-gov-text text-xs font-medium"
                        >
                          Mobile Number / GSTIN
                        </Label>
                        <div className="relative mt-1">
                          <Smartphone
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-muted"
                          />
                          <Input
                            id="phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Enter 10-digit mobile number"
                            className="pl-9 text-xs h-9"
                            maxLength={10}
                            data-ocid="login.otp_phone.input"
                          />
                        </div>
                        {otpError && (
                          <p
                            className="text-red-600 text-xs mt-1"
                            data-ocid="login.otp.error_state"
                          >
                            {otpError}
                          </p>
                        )}
                      </div>
                      <Button
                        onClick={handleSendOtp}
                        disabled={otpLoading}
                        className="w-full bg-gov-accent hover:bg-gov-blue text-white text-xs h-9"
                        data-ocid="login.get_otp.button"
                      >
                        {otpLoading ? "Sending OTP..." : "Get OTP"}
                      </Button>
                      <div className="border-t border-gov-border pt-4">
                        <p className="text-xs text-gov-muted mb-2 font-medium">
                          Quick Demo Login:
                        </p>
                        <div className="space-y-2">
                          {DEMO_ACCOUNTS.map((acc) => (
                            <button
                              type="button"
                              key={acc.phone}
                              onClick={() => handleDemoOtpLogin(acc)}
                              className="w-full text-left text-xs p-2 border border-gov-border rounded hover:bg-gov-light transition-colors"
                            >
                              <span className="font-medium text-gov-navy">
                                {acc.name}
                              </span>
                              <span className="text-gov-muted ml-2">
                                ({acc.phone})
                              </span>
                              <span className="ml-2 text-xs bg-blue-50 text-blue-700 px-1.5 rounded capitalize">
                                {acc.role.replace("_", " ")}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded p-3 text-sm">
                        <p className="text-green-700">
                          OTP sent to <strong>{phone}</strong>
                        </p>
                        <p className="text-green-600 text-xs mt-1">
                          Demo OTP:{" "}
                          <strong className="font-mono text-lg tracking-widest">
                            {generatedOtp}
                          </strong>
                        </p>
                      </div>
                      <div>
                        <Label
                          htmlFor="otp"
                          className="text-gov-text text-xs font-medium"
                        >
                          Enter OTP
                        </Label>
                        <div className="relative mt-1">
                          <Lock
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-muted"
                          />
                          <Input
                            id="otp"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            type={showOtp ? "text" : "password"}
                            placeholder="Enter 6-digit OTP"
                            className="pl-9 pr-9 text-xs h-9"
                            maxLength={6}
                            data-ocid="login.otp.input"
                          />
                          <button
                            type="button"
                            onClick={() => setShowOtp(!showOtp)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gov-muted"
                          >
                            {showOtp ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                        {otpError && (
                          <p
                            className="text-red-600 text-xs mt-1"
                            data-ocid="login.otp.error_state"
                          >
                            {otpError}
                          </p>
                        )}
                      </div>
                      <Button
                        onClick={handleVerifyOtp}
                        disabled={otpLoading}
                        className="w-full bg-gov-accent hover:bg-gov-blue text-white text-xs h-9"
                        data-ocid="login.verify_otp.button"
                      >
                        {otpLoading ? "Verifying..." : "Verify & Login"}
                      </Button>
                      <button
                        type="button"
                        onClick={() => {
                          setStep("phone");
                          setOtp("");
                          setOtpError("");
                        }}
                        className="text-xs text-gov-accent hover:underline"
                        data-ocid="login.change_mobile.button"
                      >
                        ← Change Mobile Number
                      </button>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="Login Help">
            <ul className="text-xs text-gov-text space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold">•</span> Use your
                username or GSTIN to login
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold">•</span> Password must
                be at least 8 characters
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold">•</span> CAPTCHA is
                case-insensitive
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold">•</span> OTP is valid
                for 10 minutes
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gov-teal font-bold">•</span> Use quick
                demo login buttons to try different roles
              </li>
            </ul>
          </SectionCard>
          <SectionCard title="Demo Credentials">
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <div
                  key={acc.username}
                  className="bg-gov-light border border-gov-border rounded p-2"
                >
                  <p className="text-xs font-semibold text-gov-navy">
                    {acc.name}
                  </p>
                  <p className="text-xs text-gov-muted">
                    Username: <span className="font-mono">{acc.username}</span>
                  </p>
                  <p className="text-xs text-gov-muted">
                    Password: <span className="font-mono">{acc.password}</span>
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>
          <SectionCard title="Advisory">
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
              <p className="text-xs text-yellow-800">
                This is a <strong>learning portal</strong>. Do not enter real
                personal data. Use the demo accounts provided.
              </p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
