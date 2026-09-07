"use client";

import { useState } from "react";
import { IDCard, IDCardData } from "@/components/admin/IDCard";
import {
  Printer,
  Search,
  Users,
  GraduationCap,
  Sparkles,
  CheckSquare,
  Square,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

const SAMPLE_STUDENTS: IDCardData[] = [
  {
    id: "st-1",
    name: "Muhammad Ibrahim",
    role: "STUDENT",
    classOrDesignation: "Grade 3 (Green)",
    admissionNoOrEmpId: "ERK-2026-001",
    campus: "Main Campus",
    guardianName: "Tariq Mehmood",
    bloodGroup: "B+",
    emergencyPhone: "+92 300 1234567",
  },
  {
    id: "st-2",
    name: "Zainab Ibrahim",
    role: "STUDENT",
    classOrDesignation: "Montessori (Blue)",
    admissionNoOrEmpId: "ERK-2026-002",
    campus: "Main Campus",
    guardianName: "Tariq Mehmood",
    bloodGroup: "O+",
    emergencyPhone: "+92 300 1234567",
  },
  {
    id: "st-3",
    name: "Ayan Ali",
    role: "STUDENT",
    classOrDesignation: "Grade 5 (Red)",
    admissionNoOrEmpId: "ERK-2026-003",
    campus: "Main Campus",
    guardianName: "Ali Hassan",
    bloodGroup: "A+",
    emergencyPhone: "+92 321 9876543",
  },
  {
    id: "st-4",
    name: "Fatima Noor",
    role: "STUDENT",
    classOrDesignation: "Grade 10 (Gold)",
    admissionNoOrEmpId: "ERK-2026-004",
    campus: "City Campus",
    guardianName: "Dr. Usman Noor",
    bloodGroup: "AB+",
    emergencyPhone: "+92 333 5551212",
  },
];

const SAMPLE_STAFF: IDCardData[] = [
  {
    id: "stf-1",
    name: "Mrs. Ayesha Khan",
    role: "STAFF",
    classOrDesignation: "Senior Science Teacher",
    admissionNoOrEmpId: "EMP-2024-012",
    campus: "Main Campus",
    bloodGroup: "A+",
    emergencyPhone: "+92 300 4443322",
  },
  {
    id: "stf-2",
    name: "Mr. Bilal Ahmed",
    role: "STAFF",
    classOrDesignation: "Mathematics Head",
    admissionNoOrEmpId: "EMP-2023-005",
    campus: "Main Campus",
    bloodGroup: "B+",
    emergencyPhone: "+92 312 7778899",
  },
];

export default function IDCardGeneratorPage() {
  const [activeTab, setActiveTab] = useState<"STUDENT" | "STAFF">("STUDENT");
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackSide, setShowBackSide] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(["st-1", "st-2", "st-3", "st-4"]);

  const list = activeTab === "STUDENT" ? SAMPLE_STUDENTS : SAMPLE_STAFF;

  const filtered = list.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.admissionNoOrEmpId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.classOrDesignation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((item) => item.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner (Hidden during print) */}
      <div className="bg-gradient-to-r from-[#0a1626] via-[#12233f] to-[#0a1626] rounded-3xl p-6 text-white border border-[#b8924f]/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40">
              PREMIUM CREATIVE STUDIO
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
            Identity Card Studio
          </h1>
          <p className="text-xs text-slate-300">
            Generate and batch-print high-resolution PVC student identity cards & staff badges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowBackSide(!showBackSide)}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <RotateCcw className="w-4 h-4 text-[#b8924f]" />
            <span>{showBackSide ? "Show Front Side" : "Show Back Side"}</span>
          </button>

          <button
            onClick={handlePrint}
            disabled={selectedIds.length === 0}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#9c2b3d] to-[#852332] hover:from-[#852332] hover:to-[#9c2b3d] text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md disabled:opacity-50"
          >
            <Printer className="w-4 h-4" />
            <span>Print Selected Cards ({selectedIds.length})</span>
          </button>
        </div>
      </div>

      {/* Controls & Search Bar (Hidden during print) */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Tab Switcher */}
          <div className="flex items-center gap-2 bg-[#faf7ef] p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => {
                setActiveTab("STUDENT");
                setSelectedIds(SAMPLE_STUDENTS.map((s) => s.id));
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === "STUDENT"
                  ? "bg-[#12233f] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-[#b8924f]" />
              <span>Student ID Cards</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("STAFF");
                setSelectedIds(SAMPLE_STAFF.map((s) => s.id));
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === "STAFF"
                  ? "bg-[#12233f] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="w-4 h-4 text-[#b8924f]" />
              <span>Staff ID Badges</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab === "STUDENT" ? "students" : "staff"} by name or ID...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#faf7ef] border border-slate-200 rounded-2xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#12233f]"
            />
          </div>

          {/* Select All Toggle */}
          <button
            onClick={toggleSelectAll}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700 flex items-center gap-2 transition-colors"
          >
            {selectedIds.length === filtered.length && filtered.length > 0 ? (
              <CheckSquare className="w-4 h-4 text-[#9c2b3d]" />
            ) : (
              <Square className="w-4 h-4 text-slate-400" />
            )}
            <span>Select All ({filtered.length})</span>
          </button>
        </div>
      </div>

      {/* ID Cards Display Container — Flexbox ensures ZERO OVERLAPPING */}
      <div className="print:p-0">
        <div className="flex flex-wrap justify-center sm:justify-start gap-8 print:grid print:grid-cols-2 print:gap-4">
          {filtered
            .filter((item) => selectedIds.includes(item.id))
            .map((item) => (
              <div key={item.id} className="relative group shrink-0">
                {/* Checkbox badge overlay (hidden in print) */}
                <button
                  onClick={() => toggleSelect(item.id)}
                  className={`absolute top-3 right-3 z-30 p-1.5 rounded-full shadow-lg transition-all duration-200 print:hidden ${
                    selectedIds.includes(item.id)
                      ? "bg-[#9c2b3d] text-white ring-2 ring-white"
                      : "bg-white/90 text-slate-400 hover:text-slate-700"
                  }`}
                  title={selectedIds.includes(item.id) ? "Deselect Card" : "Select Card"}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>

                <IDCard data={item} showBack={showBackSide} />
              </div>
            ))}
        </div>

        {selectedIds.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm print:hidden">
            <Sparkles className="w-12 h-12 text-[#b8924f] mx-auto mb-3 opacity-60" />
            <h3 className="text-base font-extrabold text-[#12233f] font-display">No Cards Selected</h3>
            <p className="text-xs text-slate-500 mt-1">Select students or staff members above to generate identity cards.</p>
          </div>
        )}
      </div>
    </div>
  );
}
