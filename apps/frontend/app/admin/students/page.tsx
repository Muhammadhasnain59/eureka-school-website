"use client";

import Link from "next/link";
import { Users, Search, Filter, Plus, Edit, Trash2, GraduationCap, CheckCircle2, UserCheck, X, QrCode } from "lucide-react";
import { useState } from "react";

interface StudentItem {
  id: string;
  admissionNo: string;
  name: string;
  gender: string;
  campus: string;
  className: string;
  section: string;
  parentName: string;
  parentPhone: string;
  avatarUrl?: string;
}

const SAMPLE_STUDENTS: StudentItem[] = [
  {
    id: "st-1",
    admissionNo: "ERK-2026-001",
    name: "Muhammad Ibrahim",
    gender: "Male",
    campus: "Main Campus",
    className: "Grade 3",
    section: "Green",
    parentName: "Tariq Mehmood",
    parentPhone: "+92 300 1234567",
  },
  {
    id: "st-2",
    admissionNo: "ERK-2026-002",
    name: "Zainab Fatima",
    gender: "Female",
    campus: "Main Campus",
    className: "Montessori",
    section: "Blue",
    parentName: "Usman Ali",
    parentPhone: "+92 301 9876543",
  },
  {
    id: "st-3",
    admissionNo: "ERK-2026-003",
    name: "Ahmed Hassan",
    gender: "Male",
    campus: "City Branch",
    className: "Grade 5",
    section: "Section A",
    parentName: "Hassan Raza",
    parentPhone: "+92 321 5554433",
  },
  {
    id: "st-4",
    admissionNo: "ERK-2026-004",
    name: "Ayesha Omer",
    gender: "Female",
    campus: "City Branch",
    className: "Prep / KG",
    section: "Rose",
    parentName: "Omer Farooq",
    parentPhone: "+92 333 7778899",
  },
  {
    id: "st-5",
    admissionNo: "ERK-2026-005",
    name: "Hamza Malik",
    gender: "Male",
    campus: "Main Campus",
    className: "Grade 10 (Matric)",
    section: "Science A",
    parentName: "Bilal Malik",
    parentPhone: "+92 345 6661122",
  },
];

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<StudentItem[]>(SAMPLE_STUDENTS);
  const [search, setSearch] = useState("");
  const [campusFilter, setCampusFilter] = useState("ALL");
  const [classFilter, setClassFilter] = useState("ALL");
  const [showAddModal, setShowAddModal] = useState(false);

  const [newStudent, setNewStudent] = useState({
    admissionNo: `ERK-2026-${Math.floor(100 + Math.random() * 900)}`,
    name: "",
    gender: "Male",
    campus: "Main Campus",
    className: "Grade 1",
    section: "Green",
    parentName: "",
    parentPhone: "",
    avatarUrl: "",
  });

  const filteredStudents = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
      s.parentName.toLowerCase().includes(search.toLowerCase());
    const matchCampus = campusFilter === "ALL" || s.campus === campusFilter;
    const matchClass = classFilter === "ALL" || s.className.includes(classFilter);
    return matchSearch && matchCampus && matchClass;
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.parentName) return;

    const created: StudentItem = {
      id: `st-${Date.now()}`,
      ...newStudent,
    };

    setStudents([created, ...students]);
    setNewStudent({
      admissionNo: `ERK-2026-${Math.floor(100 + Math.random() * 900)}`,
      name: "",
      gender: "Male",
      campus: "Main Campus",
      className: "Grade 1",
      section: "Green",
      parentName: "",
      parentPhone: "",
      avatarUrl: "",
    });
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">Student Directory & Records</h1>
          <p className="text-xs text-slate-500">
            Maintain complete student profiles, admission numbers, class sections, and parent contact details.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Register New Student
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, admission no, or parent..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          />
        </div>

        {/* Campus Filter */}
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={campusFilter}
            onChange={(e) => setCampusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="ALL">All Campuses</option>
            <option value="Main Campus">Main Campus</option>
            <option value="City Branch">City Branch</option>
          </select>
        </div>

        {/* Class Filter */}
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
        >
          <option value="ALL">All Classes (Montessori – Grade 10)</option>
          <option value="Montessori">Montessori</option>
          <option value="Play Group">Play Group</option>
          <option value="Prep">Prep / KG</option>
          <option value="Grade 1">Grade 1</option>
          <option value="Grade 3">Grade 3</option>
          <option value="Grade 5">Grade 5</option>
          <option value="Grade 10">Grade 10</option>
        </select>
      </div>

      {/* Student Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Admission No</th>
                <th className="p-4 font-bold">Student Name</th>
                <th className="p-4 font-bold">Campus</th>
                <th className="p-4 font-bold">Class & Section</th>
                <th className="p-4 font-bold">Parent / Guardian</th>
                <th className="p-4 font-bold">Parent Phone</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No student records found matching search filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono font-bold text-[#9c2b3d]">{s.admissionNo}</td>
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#12233f]/10 text-[#12233f] font-bold flex items-center justify-center text-xs shrink-0">
                        {s.name[0]}
                      </div>
                      <span>{s.name}</span>
                    </td>
                    <td className="p-4 font-medium text-slate-700">{s.campus}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full font-bold bg-[#faf7ef] text-[#12233f] border border-slate-200">
                        {s.className} ({s.section})
                      </span>
                    </td>
                    <td className="p-4 font-medium text-slate-800">{s.parentName}</td>
                    <td className="p-4 text-slate-600 font-mono">{s.parentPhone}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href="/admin/id-cards"
                          className="p-1.5 rounded-lg text-[#b8924f] hover:text-[#9c2b3d] hover:bg-[#faf7ef] transition-colors"
                          title="Print Student ID Card"
                        >
                          <QrCode className="w-4 h-4" />
                        </Link>
                        <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold font-display text-[#12233f]">Register New Student</h3>
                <p className="text-xs text-slate-500">Create student admission record.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Admission No *</label>
                  <input
                    type="text"
                    required
                    value={newStudent.admissionNo}
                    onChange={(e) => setNewStudent({ ...newStudent, admissionNo: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Child's Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ibrahim Tariq"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Campus *</label>
                  <select
                    value={newStudent.campus}
                    onChange={(e) => setNewStudent({ ...newStudent, campus: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  >
                    <option value="Main Campus">Main Campus</option>
                    <option value="City Branch">City Branch</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Class *</label>
                  <select
                    value={newStudent.className}
                    onChange={(e) => setNewStudent({ ...newStudent, className: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  >
                    <option value="Montessori">Montessori</option>
                    <option value="Play Group">Play Group</option>
                    <option value="Prep / KG">Prep / KG</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 5">Grade 5</option>
                    <option value="Grade 10 (Matric)">Grade 10 (Matric)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Parent / Guardian Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq Mehmood"
                    value={newStudent.parentName}
                    onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Parent Phone *</label>
                  <input
                    type="text"
                    required
                    placeholder="03001234567"
                    value={newStudent.parentPhone}
                    onChange={(e) => setNewStudent({ ...newStudent, parentPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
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
                  Save Student Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
