"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useTopicDetailQuery } from "@/lib/api/useCatalog";
import { PdfPreviewModal } from "@/components/worksheets/PdfPreviewModal";
import { ArrowLeft, BookOpen, Download, Eye, FileText, CheckCircle, Sparkles, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";
import type { WorksheetItemDTO } from "@eureka/shared";

export default function TopicDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "numbers-counting";

  const { data: topic, isLoading } = useTopicDetailQuery(slug);
  const [activePreview, setActivePreview] = useState<WorksheetItemDTO | null>(null);

  if (isLoading || !topic) {
    return (
      <div className="min-h-screen bg-[#faf7ef] flex items-center justify-center p-12">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-[#12233f] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm font-semibold text-slate-600">Loading topic worksheets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7ef] text-[#1c2430]">
      {/* Top Breadcrumb Header */}
      <div className="bg-[#12233f] text-white py-4 px-4 sm:px-6 lg:px-8 border-b border-[#b8924f]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/worksheets"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Worksheets Catalog
          </Link>
          <div className="text-xs text-[#b8924f] font-semibold">
            {topic.subjectName} {topic.gradeName && `• ${topic.gradeName}`}
          </div>
        </div>
      </div>

      {/* Main Topic Banner */}
      <section className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white py-12 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/30">
              {topic.subjectName}
            </span>
            {topic.gradeName && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#9c2b3d]/20 text-rose-300 border border-[#9c2b3d]/40">
                {topic.gradeName}
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-slate-300">
              {topic.resourceCount} Printable Resources
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            {topic.title}
          </h1>

          <p className="text-slate-300 text-base max-w-3xl leading-relaxed">{topic.description}</p>

          {/* Brochure Educational Skill Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            {topic.skills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-white/10 text-slate-200"
              >
                <Sparkles className="w-3 h-3 text-[#b8924f]" /> {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Learning Objectives Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e4dcc8] shadow-sm space-y-4">
          <h2 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#b8924f]" /> Learning Objectives & Habits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topic.learningObjectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#faf7ef]">
                <CheckCircle className="w-4 h-4 text-[#9c2b3d] shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-slate-700 leading-relaxed">{obj}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Printable Worksheets Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-display text-[#12233f] flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#9c2b3d]" /> Printable Worksheets & Guides
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Instant PDF Preview & Direct Download
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topic.worksheets.map((ws) => (
              <div
                key={ws.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#b8924f] hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        ws.difficulty === "Beginner"
                          ? "bg-emerald-100 text-emerald-800"
                          : ws.difficulty === "Intermediate"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {ws.difficulty}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {ws.pageCount} Pages • {ws.fileSize}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-display text-[#12233f] group-hover:text-[#9c2b3d] transition-colors">
                    {ws.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setActivePreview(ws)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#12233f] hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview PDF
                  </button>
                  <a
                    href={ws.pdfUrl}
                    download={`${ws.slug}.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-2 rounded-xl bg-[#b8924f]/15 hover:bg-[#b8924f] text-[#b8924f] hover:text-white transition-colors"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Recommended Topics */}
        {topic.relatedTopics && topic.relatedTopics.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <h2 className="text-xl font-bold font-display text-[#12233f]">
              Related Topics in {topic.subjectName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topic.relatedTopics.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-all space-y-3"
                >
                  <span className="text-xs font-semibold text-[#b8924f]">{rel.gradeName || "All Grades"}</span>
                  <h4 className="text-sm font-bold text-[#12233f]">{rel.title}</h4>
                  <Link
                    href={`/worksheets/${rel.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9c2b3d] hover:underline"
                  >
                    View Topic <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Interactive PDF Previewer Modal */}
      <PdfPreviewModal worksheet={activePreview} onClose={() => setActivePreview(null)} />
    </div>
  );
}
