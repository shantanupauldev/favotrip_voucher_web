"use client";

import React from "react";

export default function ActivitySection({ activities = [] }) {
  if (!activities.length) {
    return (
      <section className="px-4 sm:px-6 py-6 border border-gray-200 rounded-xl bg-white">
        <p className="text-gray-600">Geen activiteiten beschikbaar.</p>
      </section>
    );
  }

  return (
    <section
      className="
        px-4 sm:px-6 
        py-6 sm:py-8 
        border border-gray-200 
        rounded-xl 
        bg-white 
        space-y-6
      "
    >
      {activities.map((act, idx) => (
        <div key={act.activity_id || idx} className="space-y-3 sm:space-y-4">
          {/* Title */}
          <h3
            className="
              text-xl sm:text-[1.7rem] 
              font-semibold text-gray-900 
              flex items-center gap-3
            "
          >
            <img
              src="/ticket-icon.svg"
              alt="logo"
              className="w-5 h-5"
            />
            {act.title}
          </h3>

          {/* Description */}
          <div
            className="
              text-gray-700 
              text-base sm:text-[18px] 
              leading-relaxed
            "
            dangerouslySetInnerHTML={{ __html: act.description }}
          />
        </div>
      ))}
    </section>
  );
}