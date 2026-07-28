"use client";

import { useEffect } from "react";
import { X, Download, Printer, FileText, CheckCircle } from "lucide-react";
import type { WorksheetItemDTO } from "@eureka/shared";

interface PdfPreviewModalProps {
  worksheet: WorksheetItemDTO | null;
  onClose: () => void;
}

export function PdfPreviewModal({ worksheet, onClose }: PdfPreviewModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!worksheet) return null;

  const handlePrint = () => {
    const printWindow = window.open(worksheet.pdfUrl, "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#12233f] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#b8924f]/20 rounded-lg text-[#b8924f]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-white">{worksheet.title}</h3>
              <p className="text-xs text-slate-300">
                {worksheet.pageCount} Pages • {worksheet.fileSize} • {worksheet.difficulty} Level
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={worksheet.pdfUrl}
              download={`${worksheet.slug}.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#b8924f] hover:bg-[#a37f3f] text-white text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> Download
            </a>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content / PDF Container */}
        <div className="flex-1 bg-slate-100 p-4 min-h-[450px] overflow-hidden relative flex flex-col items-center justify-center">
          <iframe
            src={worksheet.pdfUrl}
            title={worksheet.title}
            className="w-full h-[520px] rounded-lg border border-slate-300 bg-white shadow-inner"
          />

          {worksheet.hasAnswerKey && (
            <div className="absolute bottom-6 left-6 px-3 py-1.5 bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" /> Answer Key Included
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
