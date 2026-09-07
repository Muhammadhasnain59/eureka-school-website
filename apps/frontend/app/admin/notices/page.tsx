"use client";

import { useState } from "react";
import { Bell, Plus, Trash2, Calendar, Users, Building2, CheckCircle2, Send, Sparkles } from "lucide-react";

interface NoticeItem {
  id: string;
  title: string;
  content: string;
  audience: "ALL" | "PARENTS" | "STAFF";
  campus: string;
  date: string;
}

const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: "n-1",
    title: "Mid-Term Examination Schedule Session 2026–2027",
    content:
      "Examinations for Montessori through Grade 10 will commence from October 12, 2026. Date sheets and syllabus outlines have been uploaded to parent portals.",
    audience: "PARENTS",
    campus: "All Campuses",
    date: "Sept 06, 2026",
  },
  {
    id: "n-2",
    title: "Parent-Teacher Meeting (PTM) Announcement",
    content:
      "PTM for progress review scheduled for Saturday, September 20, across all campuses. Parents are requested to visit during designated class time slots.",
    audience: "PARENTS",
    campus: "Main Campus",
    date: "Sept 02, 2026",
  },
  {
    id: "n-3",
    title: "Bookless Learning Digital Resource Update",
    content:
      "Updated interactive math and science modules uploaded to student tablet packages. Teachers are requested to align weekly lesson plans accordingly.",
    audience: "STAFF",
    campus: "All Campuses",
    date: "Aug 28, 2026",
  },
];

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [showAddForm, setShowAddForm] = useState(false);
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  const [newNotice, setNewNotice] = useState({
    title: "",
    content: "",
    audience: "PARENTS" as NoticeItem["audience"],
    campus: "All Campuses",
  });

  const handlePostNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;

    const created: NoticeItem = {
      id: `n-${Date.now()}`,
      title: newNotice.title,
      content: newNotice.content,
      audience: newNotice.audience,
      campus: newNotice.campus,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
    };

    setNotices([created, ...notices]);
    setNewNotice({ title: "", content: "", audience: "PARENTS", campus: "All Campuses" });
    setShowAddForm(false);
    setPublishedSuccess(true);
    setTimeout(() => setPublishedSuccess(false), 4000);
  };

  const handleDelete = (id: string) => {
    setNotices(notices.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            School Notices & Announcements
          </h1>
          <p className="text-xs text-slate-500">
            Publish school bulletins and circulars. Target notices specifically for Parents or Staff members.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> {showAddForm ? "Close Form" : "Create New Notice"}
        </button>
      </div>

      {publishedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Notice published successfully! Parents and Staff will view it upon login.</span>
        </div>
      )}

      {/* Post Notice Form */}
      {showAddForm && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-4 animate-in slide-in-from-top-4">
          <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
            <Send className="w-5 h-5 text-[#b8924f]" /> Create & Broadcast Announcement
          </h3>

          <form onSubmit={handlePostNotice} className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Notice Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Mid-Term Examination Schedule Announcement"
                value={newNotice.title}
                onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Target Audience *</label>
                <select
                  value={newNotice.audience}
                  onChange={(e) => setNewNotice({ ...newNotice, audience: e.target.value as NoticeItem["audience"] })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                >
                  <option value="PARENTS">Parents Only</option>
                  <option value="STAFF">Staff & Teachers Only</option>
                  <option value="ALL">All School Members (Parents & Staff)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Campus Scope *</label>
                <select
                  value={newNotice.campus}
                  onChange={(e) => setNewNotice({ ...newNotice, campus: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                >
                  <option value="All Campuses">All Campuses</option>
                  <option value="Main Campus">Main Campus</option>
                  <option value="City Branch">City Branch</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Notice Body Content *</label>
              <textarea
                rows={4}
                required
                placeholder="Enter details of the circular or announcement..."
                value={newNotice.content}
                onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#9c2b3d] text-white font-bold hover:bg-[#852332] shadow-sm"
              >
                Publish Notice Now
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Published Notices Feed */}
      <div className="space-y-4">
        <h3 className="text-base font-bold font-display text-[#12233f] flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#9c2b3d]" /> Published School Notices ({notices.length})
        </h3>

        <div className="space-y-4">
          {notices.map((n) => (
            <div key={n.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      n.audience === "PARENTS"
                        ? "bg-rose-100 text-rose-800"
                        : n.audience === "STAFF"
                        ? "bg-[#b8924f]/20 text-[#b8924f]"
                        : "bg-[#12233f]/10 text-[#12233f]"
                    }`}
                  >
                    AUDIENCE: {n.audience}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">· {n.campus}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 font-mono">{n.date}</span>
                  <button
                    onClick={() => handleDelete(n.id)}
                    className="p-1 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h4 className="text-base font-bold font-display text-[#12233f]">{n.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
