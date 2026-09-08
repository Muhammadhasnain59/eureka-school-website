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
  Camera,
  Plus,
  X,
} from "lucide-react";

const INITIAL_STUDENTS: IDCardData[] = [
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

const INITIAL_STAFF: IDCardData[] = [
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
  const [students, setStudents] = useState<IDCardData[]>(INITIAL_STUDENTS);
  const [staffList, setStaffList] = useState<IDCardData[]>(INITIAL_STAFF);
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackSide, setShowBackSide] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>(["st-1", "st-2", "st-3", "st-4"]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCard, setNewCard] = useState<Partial<IDCardData>>({
    role: "STUDENT",
    name: "",
    classOrDesignation: "Grade 1 (Green)",
    admissionNoOrEmpId: `ERK-2026-00${Math.floor(Math.random() * 90 + 10)}`,
    campus: "Main Campus",
    guardianName: "",
    bloodGroup: "B+",
    emergencyPhone: "+92 300 1234567",
    avatarUrl: "",
  });

  const list = activeTab === "STUDENT" ? students : staffList;

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCard.name || !newCard.admissionNoOrEmpId) return;

    const role = newCard.role || "STUDENT";
    const newId = `${role === "STUDENT" ? "st" : "stf"}-${Date.now()}`;
    const cardData: IDCardData = {
      id: newId,
      name: newCard.name,
      role: role,
      classOrDesignation: newCard.classOrDesignation || "Grade 1",
      admissionNoOrEmpId: newCard.admissionNoOrEmpId,
      campus: newCard.campus || "Main Campus",
      guardianName: newCard.guardianName,
      bloodGroup: newCard.bloodGroup || "O+",
      emergencyPhone: newCard.emergencyPhone || "+92 300 1234567",
      avatarUrl: newCard.avatarUrl,
    };

    if (role === "STUDENT") {
      setStudents([cardData, ...students]);
      setActiveTab("STUDENT");
    } else {
      setStaffList([cardData, ...staffList]);
      setActiveTab("STAFF");
    }

    setSelectedIds([newId, ...selectedIds]);
    setShowAddModal(false);
    setNewCard({
      role: "STUDENT",
      name: "",
      classOrDesignation: "Grade 1 (Green)",
      admissionNoOrEmpId: `ERK-2026-00${Math.floor(Math.random() * 90 + 10)}`,
      campus: "Main Campus",
      guardianName: "",
      bloodGroup: "B+",
      emergencyPhone: "+92 300 1234567",
      avatarUrl: "",
    });
  };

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

  const handlePhotoUpload = (id: string, photoUrl: string) => {
    if (activeTab === "STUDENT") {
      setStudents(
        students.map((item) => (item.id === id ? { ...item, avatarUrl: photoUrl } : item))
      );
    } else {
      setStaffList(
        staffList.map((item) => (item.id === id ? { ...item, avatarUrl: photoUrl } : item))
      );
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
            Generate, upload photos, and batch-print high-resolution PVC student identity cards & staff badges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-[#b8924f] hover:bg-[#a37f3f] text-slate-950 font-black text-xs flex items-center gap-2 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Create New ID Card</span>
          </button>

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
                setSelectedIds(students.map((s) => s.id));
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
                setSelectedIds(staffList.map((s) => s.id));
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

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#b8924f] shrink-0" />
          <span>
            <strong>Photo Upload Tip:</strong> Click the camera icon or hover over any student/staff avatar frame below to pick and upload their passport photo!
          </span>
        </div>
      </div>

      {/* ID Cards Display Container */}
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

                <IDCard
                  data={item}
                  showBack={showBackSide}
                  onPhotoUpload={handlePhotoUpload}
                />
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

      {/* Create New ID Card Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold font-display text-[#12233f]">Generate New Identity Card</h3>
                <p className="text-xs text-slate-500">Add student or staff member identity card details.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-4 text-xs">
              {/* Type Switcher */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Card Type *</label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() =>
                      setNewCard({
                        ...newCard,
                        role: "STUDENT",
                        classOrDesignation: "Grade 1 (Green)",
                        admissionNoOrEmpId: `ERK-2026-00${Math.floor(Math.random() * 90 + 10)}`,
                      })
                    }
                    className={`py-2 rounded-lg font-bold transition-all ${
                      newCard.role === "STUDENT" ? "bg-[#12233f] text-white shadow-xs" : "text-slate-600"
                    }`}
                  >
                    Student ID Card
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNewCard({
                        ...newCard,
                        role: "STAFF",
                        classOrDesignation: "Subject Specialist",
                        admissionNoOrEmpId: `EMP-2026-00${Math.floor(Math.random() * 90 + 10)}`,
                      })
                    }
                    className={`py-2 rounded-lg font-bold transition-all ${
                      newCard.role === "STAFF" ? "bg-[#12233f] text-white shadow-xs" : "text-slate-600"
                    }`}
                  >
                    Staff ID Badge
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder={newCard.role === "STUDENT" ? "e.g. Zainab Fatima" : "e.g. Sir Hamza Tariq"}
                    value={newCard.name || ""}
                    onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">
                    {newCard.role === "STUDENT" ? "Admission No *" : "Employee ID *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={newCard.admissionNoOrEmpId || ""}
                    onChange={(e) => setNewCard({ ...newCard, admissionNoOrEmpId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">
                    {newCard.role === "STUDENT" ? "Class & Section *" : "Designation *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={newCard.role === "STUDENT" ? "Grade 4 (Blue)" : "Vice Principal"}
                    value={newCard.classOrDesignation || ""}
                    onChange={(e) => setNewCard({ ...newCard, classOrDesignation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Campus Branch *</label>
                  <select
                    value={newCard.campus || "Main Campus"}
                    onChange={(e) => setNewCard({ ...newCard, campus: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  >
                    <option value="Main Campus">Main Campus</option>
                    <option value="City Campus">City Campus</option>
                    <option value="Gulberg Campus">Gulberg Campus</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {newCard.role === "STUDENT" && (
                  <div className="space-y-1">
                    <label className="font-bold text-slate-700">Guardian Name</label>
                    <input
                      type="text"
                      placeholder="Father / Guardian Name"
                      value={newCard.guardianName || ""}
                      onChange={(e) => setNewCard({ ...newCard, guardianName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Blood Group</label>
                  <select
                    value={newCard.bloodGroup || "B+"}
                    onChange={(e) => setNewCard({ ...newCard, bloodGroup: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Emergency Phone</label>
                  <input
                    type="text"
                    placeholder="+92 300 1234567"
                    value={newCard.emergencyPhone || ""}
                    onChange={(e) => setNewCard({ ...newCard, emergencyPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#12233f] to-[#0a1626] text-white font-bold hover:opacity-95 shadow-md flex items-center gap-2"
                >
                  <Plus className="w-4 h-4 text-[#b8924f]" />
                  <span>Generate ID Card</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
