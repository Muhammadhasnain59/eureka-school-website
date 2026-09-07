"use client";

import Link from "next/link";
import { UserCheck, Search, Filter, Plus, Edit, Trash2, ShieldCheck, Mail, Phone, X, QrCode } from "lucide-react";
import { useState } from "react";

interface StaffItem {
  id: string;
  employeeId: string;
  name: string;
  designation: string;
  campus: string;
  email: string;
  phone: string;
  statusToday: "PRESENT" | "ABSENT" | "LATE" | "LEAVE";
}

const SAMPLE_STAFF: StaffItem[] = [
  {
    id: "sf-1",
    employeeId: "EMP-101",
    name: "Mrs. Ayesha Khan",
    designation: "Senior Mathematics Teacher",
    campus: "Main Campus",
    email: "teacher@eureka.edu.pk",
    phone: "+92 300 1112233",
    statusToday: "PRESENT",
  },
  {
    id: "sf-2",
    employeeId: "EMP-102",
    name: "Mr. Imran Shah",
    designation: "Head of Science Dept.",
    campus: "Main Campus",
    email: "imran.shah@eureka.edu.pk",
    phone: "+92 301 4445566",
    statusToday: "PRESENT",
  },
  {
    id: "sf-3",
    employeeId: "EMP-103",
    name: "Ms. Sadia Naeem",
    designation: "Montessori Lead Educator",
    campus: "City Branch",
    email: "sadia.naeem@eureka.edu.pk",
    phone: "+92 321 7778899",
    statusToday: "LEAVE",
  },
  {
    id: "sf-4",
    employeeId: "EMP-104",
    name: "Mr. Usman Tariq",
    designation: "Campus Administrator",
    campus: "City Branch",
    email: "usman.tariq@eureka.edu.pk",
    phone: "+92 333 9990011",
    statusToday: "PRESENT",
  },
];

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState<StaffItem[]>(SAMPLE_STAFF);
  const [search, setSearch] = useState("");
  const [campusFilter, setCampusFilter] = useState("ALL");
  const [showAddModal, setShowAddModal] = useState(false);

  const [newStaff, setNewStaff] = useState({
    employeeId: `EMP-${Math.floor(105 + Math.random() * 50)}`,
    name: "",
    designation: "Teacher",
    campus: "Main Campus",
    email: "",
    phone: "",
    statusToday: "PRESENT" as const,
  });

  const filteredStaff = staffList.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      s.designation.toLowerCase().includes(search.toLowerCase());
    const matchCampus = campusFilter === "ALL" || s.campus === campusFilter;
    return matchSearch && matchCampus;
  });

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.employeeId) return;

    const created: StaffItem = {
      id: `sf-${Date.now()}`,
      ...newStaff,
    };

    setStaffList([created, ...staffList]);
    setNewStaff({
      employeeId: `EMP-${Math.floor(105 + Math.random() * 50)}`,
      name: "",
      designation: "Teacher",
      campus: "Main Campus",
      email: "",
      phone: "",
      statusToday: "PRESENT",
    });
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setStaffList(staffList.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">Staff Directory & Records</h1>
          <p className="text-xs text-slate-500">
            Maintain staff records including Employee ID, designation, assigned campus, and attendance link.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Staff Member
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by employee ID, staff name, or designation..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          />
        </div>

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
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Employee ID</th>
                <th className="p-4 font-bold">Staff Member</th>
                <th className="p-4 font-bold">Designation</th>
                <th className="p-4 font-bold">Campus</th>
                <th className="p-4 font-bold">Contact Email</th>
                <th className="p-4 font-bold">Today's Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No staff members found matching search filters.
                  </td>
                </tr>
              ) : (
                filteredStaff.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 font-mono font-bold text-[#b8924f]">{s.employeeId}</td>
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#b8924f]/20 text-[#b8924f] font-bold flex items-center justify-center text-xs shrink-0">
                        {s.name[0]}
                      </div>
                      <span>{s.name}</span>
                    </td>
                    <td className="p-4 font-semibold text-slate-800">{s.designation}</td>
                    <td className="p-4 font-medium text-slate-700">{s.campus}</td>
                    <td className="p-4 text-slate-600 font-mono">{s.email}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10px] uppercase ${s.statusToday === "PRESENT"
                            ? "bg-emerald-100 text-emerald-800"
                            : s.statusToday === "LEAVE"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                      >
                        {s.statusToday}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href="/admin/id-cards"
                          className="p-1.5 rounded-lg text-[#b8924f] hover:text-[#9c2b3d] hover:bg-[#faf7ef] transition-colors"
                          title="Print Staff ID Badge"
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

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-bold font-display text-[#12233f]">Register New Staff Member</h3>
                <p className="text-xs text-slate-500">Create employee profile and assign campus.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Employee ID *</label>
                  <input
                    type="text"
                    required
                    value={newStaff.employeeId}
                    onChange={(e) => setNewStaff({ ...newStaff, employeeId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Staff Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mrs. Ayesha Khan"
                    value={newStaff.name}
                    onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Designation *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Teacher"
                    value={newStaff.designation}
                    onChange={(e) => setNewStaff({ ...newStaff, designation: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Campus *</label>
                  <select
                    value={newStaff.campus}
                    onChange={(e) => setNewStaff({ ...newStaff, campus: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  >
                    <option value="Main Campus">Main Campus</option>
                    <option value="City Branch">City Branch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="staff@eureka.edu.pk"
                    value={newStaff.email}
                    onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="03001112233"
                    value={newStaff.phone}
                    onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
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
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
