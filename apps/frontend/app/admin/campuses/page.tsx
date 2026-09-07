"use client";

import { useState } from "react";
import { Building2, Layers, Plus, CheckCircle, Edit, Trash2, Sparkles } from "lucide-react";

interface CampusItem {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  classesCount: number;
  studentsCount: number;
}

const INITIAL_CAMPUSES: CampusItem[] = [
  {
    id: "c-1",
    name: "Main Campus",
    code: "MC-01",
    address: "Block B, Executive Sector, Islamabad",
    phone: "+92 51 111 234 567",
    classesCount: 12,
    studentsCount: 890,
  },
  {
    id: "c-2",
    name: "City Branch",
    code: "CB-02",
    address: "Phase 4, Civic Centre, Rawalpindi",
    phone: "+92 51 987 654 321",
    classesCount: 7,
    studentsCount: 590,
  },
];

const CLASS_LEVELS = [
  { name: "Montessori", code: "MONT", group: "Early Years" },
  { name: "Play Group", code: "PG", group: "Early Years" },
  { name: "Nursery", code: "NUR", group: "Early Years" },
  { name: "Prep / KG", code: "PREP", group: "Early Years" },
  { name: "Grade 1", code: "G-01", group: "Primary School" },
  { name: "Grade 2", code: "G-02", group: "Primary School" },
  { name: "Grade 3", code: "G-03", group: "Primary School" },
  { name: "Grade 4", code: "G-04", group: "Primary School" },
  { name: "Grade 5", code: "G-05", group: "Primary School" },
  { name: "Grade 6", code: "G-06", group: "Middle School" },
  { name: "Grade 7", code: "G-07", group: "Middle School" },
  { name: "Grade 8", code: "G-08", group: "Middle School" },
  { name: "Grade 9 (Matric)", code: "G-09", group: "Secondary School" },
  { name: "Grade 10 (Matric)", code: "G-10", group: "Secondary School" },
];

export default function AdminCampusesPage() {
  const [campuses, setCampuses] = useState<CampusItem[]>(INITIAL_CAMPUSES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCampus, setNewCampus] = useState({ name: "", code: "", address: "", phone: "" });

  const handleCreateCampus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampus.name || !newCampus.code) return;

    const item: CampusItem = {
      id: `c-${Date.now()}`,
      name: newCampus.name,
      code: newCampus.code.toUpperCase(),
      address: newCampus.address || "Main City Campus",
      phone: newCampus.phone || "+92 51 000 0000",
      classesCount: 14,
      studentsCount: 0,
    };

    setCampuses([...campuses, item]);
    setNewCampus({ name: "", code: "", address: "", phone: "" });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Campus & Class Level Management
          </h1>
          <p className="text-xs text-slate-500">
            Configure school campuses, sections, and class levels from Montessori to Grade 10.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Add New Campus
        </button>
      </div>

      {/* Campuses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campuses.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#12233f]/10 text-[#12233f]">
                  CODE: {c.code}
                </span>
                <div className="flex items-center gap-1">
                  <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold font-display text-[#12233f] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#b8924f]" /> {c.name}
              </h3>
              <p className="text-xs text-slate-600">{c.address}</p>
              <p className="text-xs font-medium text-slate-500">Phone: {c.phone}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-[#faf7ef]">
                <span className="text-slate-500 block">Classes Configured</span>
                <span className="font-extrabold text-base text-[#12233f]">{c.classesCount} Classes</span>
              </div>
              <div className="p-3 rounded-xl bg-[#faf7ef]">
                <span className="text-slate-500 block">Enrolled Students</span>
                <span className="font-extrabold text-base text-[#9c2b3d]">{c.studentsCount} Students</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Class Levels Configuration List */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#b8924f]" /> Configured Class Hierarchy (Montessori – Grade 10)
            </h3>
            <p className="text-xs text-slate-500">Standardized class structure active across all campuses</p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" /> 14 Levels Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {CLASS_LEVELS.map((cls) => (
            <div
              key={cls.code}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-bold text-[#12233f] block">{cls.name}</span>
                <span className="text-[10px] text-slate-500 uppercase">{cls.group}</span>
              </div>
              <span className="px-2 py-0.5 rounded font-mono text-[11px] font-bold bg-[#12233f] text-[#b8924f]">
                {cls.code}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Adding New Campus */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-display text-[#12233f]">Add New Campus</h3>
              <p className="text-xs text-slate-500">Enter campus details to register a new school branch.</p>
            </div>

            <form onSubmit={handleCreateCampus} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Campus Name *</label>
                <input
                  type="text"
                  required
                  value={newCampus.name}
                  onChange={(e) => setNewCampus({ ...newCampus, name: e.target.value })}
                  placeholder="e.g. Westridge Branch"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Campus Code *</label>
                <input
                  type="text"
                  required
                  value={newCampus.code}
                  onChange={(e) => setNewCampus({ ...newCampus, code: e.target.value })}
                  placeholder="e.g. WB-03"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Campus Address</label>
                <input
                  type="text"
                  value={newCampus.address}
                  onChange={(e) => setNewCampus({ ...newCampus, address: e.target.value })}
                  placeholder="Street address..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#9c2b3d] text-white font-bold hover:bg-[#852332]"
                >
                  Save Campus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
