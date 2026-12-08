import React, { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Send,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useApp } from "../../context/AppContext";
import { ISSUE_CATEGORIES } from "../../data/seedData";

export function ReportIssueFormContent({ isPublic = false }) {
  const { villages, currentUser, submitComplaint, demoLogin } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const tapParam = searchParams.get("tap") || "";
  const villageParam = searchParams.get("village") || "";
  const wardParam = searchParams.get("ward") || "";
  const locationParam = searchParams.get("location") || "";

  const initialVillage =
    villages.find((v) => v.name === villageParam)?.name ||
    currentUser?.village ||
    villages[0]?.name ||
    "Sundarpur";

  const initialWard =
    wardParam ||
    currentUser?.ward ||
    villages.find((v) => v.name === initialVillage)?.wards[0] ||
    "Ward 1";

  const [form, setForm] = useState({
    title: tapParam ? `Water quality issue at standpost ${tapParam}` : "",
    category: ISSUE_CATEGORIES[0],
    village: initialVillage,
    ward: initialWard,
    location: locationParam,
    tapId: tapParam,
    description: "",
    incidentDate: new Date().toISOString().slice(0, 10),
    imageUrl: "",
    imageName: "",
    citizenName: currentUser?.name || "",
  });

  const [error, setError] = useState("");
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  useEffect(() => {
    if (villageParam || wardParam || locationParam || tapParam) {
      setForm((prev) => ({
        ...prev,
        tapId: tapParam,
        village: villageParam || prev.village,
        ward: wardParam || prev.ward,
        location: locationParam || prev.location,
        title: tapParam && !prev.title ? `Water quality issue at standpost ${tapParam}` : prev.title,
      }));
    }
  }, [tapParam, villageParam, wardParam, locationParam]);

  const selectedVillageObj = villages.find((v) => v.name === form.village) || villages[0];

  const handleVillageChange = (name) => {
    const found = villages.find((v) => v.name === name);
    setForm((prev) => ({
      ...prev,
      village: name,
      ward: found?.wards[0] || "Ward 1",
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError("Image size must be under 3 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        imageUrl: reader.result,
        imageName: file.name,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) {
      setError("Please fill in the complaint title, exact location, and description.");
      return;
    }

    if (!currentUser) {
      demoLogin("citizen");
    }

    const created = submitComplaint(form);
    setSubmittedComplaint(created);
  };

  if (submittedComplaint) {
    return (
      <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-card text-center max-w-2xl mx-auto space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
            Complaint Registered Successfully
          </span>
          <h2 className="mt-3 font-display font-extrabold text-2xl text-[#12304A]">
            Tracking ID: {submittedComplaint.id}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Your report for <strong>{submittedComplaint.village}</strong> ({submittedComplaint.ward})
            has been saved and forwarded to Panchayat authorities.
          </p>
        </div>

        <div className="bg-[#F4F8FB] rounded-2xl p-4 text-left text-xs space-y-1.5 border border-slate-200/70">
          <p>
            <strong className="text-[#12304A]">Title:</strong> {submittedComplaint.title}
          </p>
          <p>
            <strong className="text-[#12304A]">Category:</strong> {submittedComplaint.category}
          </p>
          <p>
            <strong className="text-[#12304A]">Location:</strong> {submittedComplaint.location}
          </p>
          <p>
            <strong className="text-[#12304A]">Current Status:</strong> {submittedComplaint.status}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => navigate("/citizen/complaints")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12304A] hover:bg-[#1C4568] text-white text-sm font-semibold"
          >
            View in My Complaints
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setSubmittedComplaint(null);
              setForm((prev) => ({
                ...prev,
                title: "",
                location: "",
                tapId: "",
                description: "",
                imageUrl: "",
                imageName: "",
              }));
            }}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Submit Another Issue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card max-w-4xl mx-auto">
      {tapParam && (
        <div className="mb-6 flex items-start gap-3 p-4 rounded-2xl bg-[#E6F7F9] border border-[#00A6B2]/30 text-[#12304A]">
          <QrCode className="w-5 h-5 text-[#00A6B2] shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">QR Tap Prefilled: {tapParam}</p>
            <p className="text-xs text-slate-600 mt-0.5">
              Village, ward, and exact tap landmark were automatically populated from the standpost QR code.
            </p>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h2 className="font-display font-extrabold text-2xl text-[#12304A]">
          Report a Drinking Water Issue
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Provide accurate location and symptom details so Panchayat officials and water testing
          officers can respond quickly.
        </p>
      </div>

      {error && (
        <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Complaint Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Muddy tap water in morning supply"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Issue Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-[#00A6B2] outline-none"
            >
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Village Name *
            </label>
            <select
              value={form.village}
              onChange={(e) => handleVillageChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-[#00A6B2] outline-none"
            >
              {villages.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Ward Number *
            </label>
            <select
              value={form.ward}
              onChange={(e) => setForm({ ...form, ward: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-[#00A6B2] outline-none"
            >
              {(selectedVillageObj?.wards || ["Ward 1"]).map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Date of Incident *
            </label>
            <input
              type="date"
              required
              value={form.incidentDate}
              onChange={(e) => setForm({ ...form, incidentDate: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Exact Location / Landmark *
            </label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g. Near Primary School Handpump, Main Road"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
            />
          </div>

          {!currentUser && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={form.citizenName}
                onChange={(e) => setForm({ ...form, citizenName: e.target.value })}
                placeholder="Defaults to Demo Citizen if left blank"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Description *
          </label>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe water odour, colour, supply timings, or how many households are affected..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Upload Photo Evidence (Optional)
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-[#00A6B2] bg-slate-50 text-sm font-medium text-slate-700 transition-colors">
              <Upload className="w-4 h-4 text-[#00A6B2]" />
              <span>{form.imageName || "Choose image file (PNG/JPG)"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            {form.imageUrl && (
              <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">
                <ImageIcon className="w-4 h-4" />
                <span>Attached: {form.imageName}</span>
              </div>
            )}
          </div>
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="Uploaded water issue preview"
              className="mt-3 h-32 w-auto rounded-xl border border-slate-200 object-cover"
            />
          )}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          {isPublic && !currentUser ? (
            <p className="text-xs text-slate-500">
              Submitting will sign you in automatically as a Citizen so you can track resolution.{" "}
              <Link to="/login" className="text-[#00A6B2] font-semibold underline">
                Or login first
              </Link>
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00A6B2] hover:bg-[#008e99] text-white font-semibold text-sm shadow-sm transition-colors"
          >
            <Send className="w-4 h-4" />
            Submit Complaint
          </button>
        </div>
      </form>
    </div>
  );
}

export function PublicReportPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FB]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        <ReportIssueFormContent isPublic={true} />
      </div>
      <Footer />
    </div>
  );
}

export default function ReportIssuePage() {
  return <ReportIssueFormContent isPublic={false} />;
}
