import { useState } from "react";
import { toast } from "sonner";
import PageTitle from "../components/common/PageTitle";
import Breadcrumb from "../components/layout/Breadcrumb";

export default function FeedbackPage() {
  const [form, setForm] = useState({
    category: "Portal Functionality",
    subject: "",
    rating: 0,
    message: "",
    module: "Dashboard",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    "Portal Functionality",
    "Return Filing",
    "Registration",
    "Payment",
    "e-Invoice",
    "e-Way Bill",
    "General Feedback",
    "Bug Report",
  ];
  const modules = [
    "Dashboard",
    "Registration",
    "Returns",
    "Payment",
    "Refund",
    "e-Invoice",
    "e-Way Bill",
    "ITC Management",
    "Ledger",
    "Others",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-4">
        <Breadcrumb />
        <PageTitle
          title="Portal Feedback & Survey"
          subtitle="Share your feedback to help us improve the GST Portal"
        />

        {submitted ? (
          <div className="bg-white border border-gray-200 rounded shadow-sm p-8 text-center">
            <div className="text-green-500 text-5xl mb-3">✓</div>
            <h3 className="text-xl font-bold text-green-700">
              Thank You for Your Feedback!
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              Your feedback has been recorded. Reference ID: FB-{Date.now()}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  category: "Portal Functionality",
                  subject: "",
                  rating: 0,
                  message: "",
                  module: "Dashboard",
                  email: "",
                });
              }}
              className="mt-4 bg-gov-navy text-white text-sm px-4 py-2 rounded"
            >
              Submit Another
            </button>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="px-4 py-3 bg-gov-navy text-white text-sm font-semibold">
              Submit Feedback
            </div>
            <form
              className="p-4 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!form.subject || !form.message) {
                  toast.error("Fill all mandatory fields");
                  return;
                }
                if (!form.rating) {
                  toast.error("Please provide a rating");
                  return;
                }
                setSubmitted(true);
                toast.success("Feedback submitted!");
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="f1-category"
                    className="text-xs font-medium text-gray-700"
                  >
                    Category *
                  </label>
                  <select
                    id="f1-category"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value }))
                    }
                  >
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="f2-module"
                    className="text-xs font-medium text-gray-700"
                  >
                    Module *
                  </label>
                  <select
                    id="f2-module"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm mt-1"
                    value={form.module}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, module: e.target.value }))
                    }
                  >
                    {modules.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="f3-subject"
                  className="text-xs font-medium text-gray-700"
                >
                  Subject *
                </label>
                <input
                  id="f3-subject"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, subject: e.target.value }))
                  }
                  placeholder="Brief subject of your feedback"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-700 mb-0">
                  Overall Rating *
                </p>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setForm((p) => ({ ...p, rating: n }))}
                      className={`w-10 h-10 rounded-full border-2 text-sm font-bold transition-all ${
                        form.rating >= n
                          ? "bg-gov-gold border-gov-gold text-white"
                          : "bg-white border-gray-300 text-gray-400 hover:border-gov-gold"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                  <span className="self-center text-xs text-gray-500 ml-2">
                    {["Poor", "Fair", "Good", "Very Good", "Excellent"][
                      form.rating - 1
                    ] || ""}
                  </span>
                </div>
              </div>
              <div>
                <label
                  htmlFor="f4-feedback-message"
                  className="text-xs font-medium text-gray-700"
                >
                  Feedback Message *
                </label>
                <textarea
                  id="f4-feedback-message"
                  rows={4}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Describe your experience, suggestions, or issues in detail..."
                />
              </div>
              <div>
                <label
                  htmlFor="f5-email-optional"
                  className="text-xs font-medium text-gray-700"
                >
                  Email (Optional)
                </label>
                <input
                  id="f5-email-optional"
                  type="email"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm mt-1"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="For follow-up response"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-gov-navy text-white text-sm px-6 py-2 rounded"
                >
                  Submit Feedback
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      category: "Portal Functionality",
                      subject: "",
                      rating: 0,
                      message: "",
                      module: "Dashboard",
                      email: "",
                    })
                  }
                  className="bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
