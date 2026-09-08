"use client";

import React, { useRef } from "react";
import { Crest } from "@/components/shared/Crest";
import { ShieldCheck, Phone, MapPin, User, QrCode, Camera } from "lucide-react";

export interface IDCardData {
  id: string;
  name: string;
  role: "STUDENT" | "STAFF";
  classOrDesignation: string;
  admissionNoOrEmpId: string;
  campus: string;
  guardianName?: string;
  bloodGroup?: string;
  emergencyPhone?: string;
  validUntil?: string;
  avatarUrl?: string;
}

interface IDCardProps {
  data: IDCardData;
  showBack?: boolean;
  onPhotoUpload?: (id: string, photoUrl: string) => void;
}

export function IDCard({ data, showBack = false, onPhotoUpload }: IDCardProps) {
  const isStudent = data.role === "STUDENT";
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onPhotoUpload) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onPhotoUpload(data.id, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-[320px] h-[490px] bg-white rounded-3xl border-2 border-[#b8924f]/40 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between relative shrink-0 print:shadow-none print:border-slate-400 print:break-inside-avoid">
      {/* Invisible File Input for Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Top Metallic Accent Bar */}
      <div className="h-1.5 bg-gradient-to-r from-[#12233f] via-[#b8924f] to-[#9c2b3d] w-full shrink-0" />

      {/* Front Side */}
      {!showBack ? (
        <div className="flex-1 flex flex-col justify-between bg-gradient-to-b from-white via-[#faf7ef]/50 to-slate-50">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#0a1626] via-[#12233f] to-[#0a1626] text-white px-4 py-3 text-center border-b-2 border-[#b8924f] relative shadow-md">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Crest size={26} />
              <span className="font-display font-black text-xs tracking-tight text-white uppercase leading-none">
                EUREKA SCHOOL SYSTEM
              </span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-[8px] font-extrabold uppercase tracking-widest text-[#b8924f] block">
                {data.campus}
              </span>
              <span className="text-white/40 text-[8px]">•</span>
              <span className="text-[8px] font-bold text-slate-300 uppercase tracking-wider block">
                SESSION 2026–2027
              </span>
            </div>
          </div>

          {/* Photo & Profile Section */}
          <div className="p-4 flex-1 flex flex-col items-center justify-between text-center space-y-2">
            {/* Avatar Frame with Status Badge & Upload Trigger */}
            <div className="relative pt-1 group/photo">
              <div className="w-24 h-24 rounded-full ring-4 ring-[#b8924f]/30 border-2 border-white bg-white shadow-md flex items-center justify-center overflow-hidden relative">
                {data.avatarUrl ? (
                  <img src={data.avatarUrl} alt={data.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                    <User className="w-12 h-12 text-slate-400" />
                  </div>
                )}

                {/* Upload Hover Overlay */}
                {onPhotoUpload && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/50 text-white flex flex-col items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity duration-200 print:hidden"
                    title="Click to Upload Student Photo"
                  >
                    <Camera className="w-5 h-5 text-amber-300" />
                    <span className="text-[8px] font-bold uppercase mt-0.5">Upload</span>
                  </button>
                )}
              </div>

              {/* Upload Badge Button (Always visible on card edit mode) */}
              {onPhotoUpload && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute top-1 right-0 p-1.5 rounded-full bg-[#12233f] text-white shadow-md hover:bg-[#9c2b3d] transition-colors border border-white print:hidden"
                  title="Upload / Change Photo"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-300" />
                </button>
              )}

              <span
                className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[8px] font-black uppercase text-white shadow-sm border border-white/40 ${
                  isStudent
                    ? "bg-gradient-to-r from-[#9c2b3d] to-[#852332]"
                    : "bg-gradient-to-r from-[#12233f] to-[#0a1626]"
                }`}
              >
                {isStudent ? "STUDENT" : "STAFF"}
              </span>
            </div>

            {/* Name & ID */}
            <div className="space-y-0.5 pt-1">
              <h2 className="text-base font-black font-display text-slate-900 leading-tight">
                {data.name}
              </h2>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#b8924f]/15 text-[#b8924f] border border-[#b8924f]/30 text-[10px] font-mono font-bold">
                {isStudent ? `Adm No: ${data.admissionNoOrEmpId}` : `Emp ID: ${data.admissionNoOrEmpId}`}
              </span>
            </div>

            {/* Details Table Card */}
            <div className="w-full bg-white/90 backdrop-blur-xs rounded-2xl p-3 border border-slate-200 shadow-xs text-left text-xs space-y-1.5">
              <div className="flex justify-between items-center pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                  {isStudent ? "Class & Sec:" : "Designation:"}
                </span>
                <span className="font-bold text-slate-900 text-xs">{data.classOrDesignation}</span>
              </div>

              {data.guardianName && (
                <div className="flex justify-between items-center pb-1 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                    Guardian:
                  </span>
                  <span className="font-bold text-slate-800 text-xs">{data.guardianName}</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                {data.bloodGroup && (
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500 font-semibold text-[10px] uppercase tracking-wider">
                      Blood:
                    </span>
                    <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 font-extrabold text-[10px]">
                      {data.bloodGroup}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1 ml-auto">
                  <span className="text-slate-400 text-[10px]">Valid:</span>
                  <span className="font-bold text-slate-700 text-[10px]">{data.validUntil || "March 2027"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Security Barcode & Signature */}
          <div className="bg-[#0a1626] text-white px-3.5 py-2.5 border-t border-[#b8924f]/40 flex items-center justify-between text-[10px]">
            {/* Scan Barcode Mock */}
            <div className="bg-white px-2 py-1 rounded flex items-center gap-1 shadow-inner">
              <QrCode className="w-3.5 h-3.5 text-slate-900" />
              <div className="font-mono text-[7px] tracking-tighter text-slate-900 font-black">
                |||| | |||||| || |
              </div>
            </div>

            <div className="text-right">
              <span className="font-serif italic text-amber-200 block text-[10px] leading-none">
                A. H. Khan
              </span>
              <span className="font-bold uppercase tracking-wider text-[#b8924f] text-[7px] block border-t border-white/20 pt-0.5 mt-0.5">
                Authorized Signature
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Back Side */
        <div className="flex-1 flex flex-col justify-between p-4 bg-gradient-to-b from-[#faf7ef] to-slate-100 text-slate-800">
          {/* Header */}
          <div className="text-center pb-2 border-b border-slate-200">
            <span className="font-display font-black text-xs text-[#12233f] uppercase block">
              EUREKA SCHOOL SYSTEM
            </span>
            <span className="text-[8px] font-extrabold text-[#b8924f] uppercase tracking-widest block mt-0.5">
              OFFICIAL IDENTITY CARD TERMS
            </span>
          </div>

          {/* Rules / Terms */}
          <div className="text-[10px] space-y-2 text-slate-600 leading-snug bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
            <p>1. This card is non-transferable property of Eureka School System and must be displayed on campus.</p>
            <p>2. Report loss or damage immediately to the Admin Office for replacement.</p>
            <p>3. If found, please return to the school address or call emergency contact.</p>
          </div>

          {/* Emergency Contacts Card */}
          <div className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2 text-[10px] shadow-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <Phone className="w-3.5 h-3.5 text-[#9c2b3d] shrink-0" />
              <div>
                <span className="font-semibold text-slate-500 block text-[9px]">Emergency Helpline:</span>
                <span className="font-mono font-extrabold text-slate-900 text-xs">
                  {data.emergencyPhone || "+92 (42) 3578-9012"}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-slate-700 pt-1 border-t border-slate-100">
              <MapPin className="w-3.5 h-3.5 text-[#12233f] shrink-0 mt-0.5" />
              <span className="text-[9px] font-medium leading-tight text-slate-600">
                14-A Main Boulevard, Gulberg III, Lahore, Pakistan
              </span>
            </div>
          </div>

          {/* Seal */}
          <div className="text-center pt-2 border-t border-slate-200">
            <span className="text-[9px] font-black uppercase text-[#12233f] tracking-widest flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#b8924f]" /> VALIDATED SYSTEM IDENTITY CARD
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
