"use client";

import React from "react";
import { Clock, User, BookOpen, MapPin } from "lucide-react";

export interface PeriodSlot {
  periodNo: number;
  timeSlot: string;
  subject: string;
  teacher: string;
  room: string;
  colorBg: string;
}

export interface DaySchedule {
  dayName: string;
  periods: PeriodSlot[];
}

interface TimetableGridProps {
  schedule: DaySchedule[];
  classNameTitle: string;
}

export function TimetableGrid({ schedule, classNameTitle }: TimetableGridProps) {
  return (
    <div className="w-full overflow-x-auto border border-slate-300 rounded-3xl bg-white shadow-sm p-4 print:p-0 print:border-none print:shadow-none">
      <div className="text-center pb-4 mb-4 border-b border-slate-200">
        <h3 className="text-xl font-black font-display text-[#12233f]">
          Weekly Class Timetable — {classNameTitle}
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Eureka School System • Session 2026–2027 • 8 Periods Daily
        </p>
      </div>

      <div className="min-w-[700px] space-y-4">
        {schedule.map((day) => (
          <div key={day.dayName} className="bg-[#faf7ef] rounded-2xl p-3 border border-slate-200">
            <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-slate-200">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9c2b3d]" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#12233f]">
                {day.dayName}
              </h4>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-[10px]">
              {day.periods.map((slot) => (
                <div
                  key={slot.periodNo}
                  className={`p-2 rounded-xl border flex flex-col justify-between space-y-1 ${slot.colorBg}`}
                >
                  <div className="flex items-center justify-between font-mono font-bold text-[9px] opacity-75">
                    <span>P{slot.periodNo}</span>
                    <span>{slot.timeSlot.split(" ")[0]}</span>
                  </div>

                  <div>
                    <span className="font-extrabold block text-xs truncate leading-tight">
                      {slot.subject}
                    </span>
                    <span className="text-[9px] font-semibold block truncate opacity-90">
                      {slot.teacher}
                    </span>
                  </div>

                  <div className="text-[8px] font-medium opacity-70 flex items-center justify-between pt-0.5 border-t border-black/10">
                    <span>{slot.room}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
