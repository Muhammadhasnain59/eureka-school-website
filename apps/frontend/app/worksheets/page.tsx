"use client";

import { useState } from "react";
import { useSubjectsQuery, useGradesQuery, useTopicsQuery, FALLBACK_TOPICS } from "@/lib/api/useCatalog";
import { Search, BookOpen, Calculator, Sparkles, PenTool, GraduationCap, ArrowRight, Filter, RefreshCw } from "lucide-react";
import Link from "next/link";

const ICON_MAP: Record<string, React.ElementType> = {
  BookOpen,
  Calculator,
  Sparkles,
  PenTool,
  GraduationCap,
};

export default function WorksheetsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");

  const { data: subjects = [], isLoading: isLoadingSubjects } = useSubjectsQuery();
  const { data: grades = [], isLoading: isLoadingGrades } = useGradesQuery();
  const { data: topics = FALLBACK_TOPICS, isLoading: isLoadingTopics, refetch } = useTopicsQuery(
    searchQuery,
    selectedSubject,
    selectedGrade
  );

  const showSkeleton = isLoadingTopics && (!topics || topics.length === 0);

  return (
    <div className="min-h-screen bg-[#faf7ef] text-[#1c2430]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white py-16 px-4 sm:px-6 lg:px-8 shadow-md relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#b8924f]/15 via-transparent to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> IMAN · ILM · IHSAN
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
            An Initiative for an Educational Renaissance
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Where Faith Inspires Excellence Through Knowledge — Deen + Dunya Curriculum & Bookless Learning Resources
          </p>

          {/* Live Search Input */}
          <div className="pt-6 max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g. Mental Math, Phonics, Prophets Stories, Science)..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#b8924f] text-sm font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-semibold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Core Pillars Banner */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4dcc8] shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-4">
            <div className="text-xs font-bold text-[#b8924f] uppercase tracking-wider">IMAN — PURPOSE</div>
            <h3 className="text-lg font-bold font-display text-[#12233f]">Faith & Moral Awareness</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Faith gives direction to knowledge and purpose to life. We nurture responsibility and moral awareness inspired by Islam.
            </p>
          </div>
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-4">
            <div className="text-xs font-bold text-[#9c2b3d] uppercase tracking-wider">ILM — KNOWLEDGE</div>
            <h3 className="text-lg font-bold font-display text-[#12233f]">Critical & Inquiry Thinking</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Knowledge sharpens the mind. We encourage curiosity, critical thinking, creativity, and intellectual independence.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-bold text-[#12233f] uppercase tracking-wider">IHSAN — EXCELLENCE</div>
            <h3 className="text-lg font-bold font-display text-[#12233f]">Pursuit of Best Character</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Striving to do one's best in learning, conduct, and service without compromising humility, integrity, or compassion.
            </p>
          </div>
        </div>

        {/* Grade Filters */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-display text-[#12233f] flex items-center gap-2">
              <Filter className="w-5 h-5 text-[#9c2b3d]" /> Browse by Grade Level
            </h2>
            {selectedGrade !== "all" && (
              <button
                onClick={() => setSelectedGrade("all")}
                className="text-xs font-semibold text-[#9c2b3d] hover:underline"
              >
                Reset Grade Filter
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedGrade("all")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedGrade === "all"
                  ? "bg-[#12233f] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              All Grades
            </button>
            {grades.map((grade) => (
              <button
                key={grade.id}
                onClick={() => setSelectedGrade(grade.slug)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedGrade === grade.slug
                    ? "bg-[#9c2b3d] text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {grade.name}
              </button>
            ))}
          </div>
        </div>

        {/* Subject Filter Tabs */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-display text-[#12233f] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#b8924f]" /> Core Academics (Deen + Dunya)
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <button
              onClick={() => setSelectedSubject("all")}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedSubject === "all"
                  ? "border-[#12233f] bg-[#12233f] text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
              }`}
            >
              <div className="text-base font-bold font-display">All Subjects</div>
              <div className="text-xs opacity-75 mt-1">Complete Curriculum</div>
            </button>

            {subjects.map((sub) => {
              const IconComp = ICON_MAP[sub.icon] || BookOpen;
              const isSelected = selectedSubject === sub.slug;
              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubject(sub.slug)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-[#9c2b3d] bg-[#9c2b3d] text-white shadow-md"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <IconComp className={`w-5 h-5 mb-2 ${isSelected ? "text-white" : "text-[#b8924f]"}`} />
                  <div className="text-sm font-bold truncate">{sub.name}</div>
                  <div className="text-xs opacity-75 mt-0.5">{sub.topicCount} Topics</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topics / Worksheet Categories Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-display text-[#12233f]">
              {selectedSubject === "all" ? "Explore Learning Topics" : "Curriculum Topics"}
            </h2>
            <button
              onClick={() => refetch()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>

          {showSkeleton ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="bg-white rounded-2xl p-6 border border-slate-200 animate-pulse space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                  <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-12 bg-slate-100 rounded"></div>
                </div>
              ))}
            </div>
          ) : topics.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-4">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-800">No topics found matching your criteria</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Try resetting your grade or subject filter, or searching for a different keyword.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubject("all");
                  setSelectedGrade("all");
                }}
                className="px-4 py-2 rounded-lg bg-[#12233f] text-white text-sm font-semibold hover:bg-slate-800"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#b8924f] hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#12233f]/10 text-[#12233f]">
                        {topic.subjectName}
                      </span>
                      {topic.gradeName && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#9c2b3d]/10 text-[#9c2b3d]">
                          {topic.gradeName}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold font-display text-[#12233f] group-hover:text-[#9c2b3d] transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{topic.description}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">
                      {topic.resourceCount} Resources Available
                    </span>
                    <Link
                      href={`/worksheets/${topic.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#b8924f] group-hover:text-[#9c2b3d] transition-colors"
                    >
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
