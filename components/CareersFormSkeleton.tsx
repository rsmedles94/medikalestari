"use client";

import React from "react";

const shimmerStyle = `
  @keyframes careers-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  .careers-shimmer {
    background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
    background-size: 200% 100%;
    animation: careers-shimmer 1.6s ease-in-out infinite;
  }
`;

const CareersFormSkeleton = () => {
  return (
    <div className="min-h-screen bg-white pb-16 md:pb-24">
      <style>{shimmerStyle}</style>

      <div className="max-w-293.75 mx-auto px-4 md:px-8 xl:max-w-none xl:px-[18vw] pt-10 md:pt-18 md:-mt-1">
        <div className="flex items-center gap-1 mb-4">
          <div className="h-3.5 w-16 rounded careers-shimmer" />
          <div className="h-3 w-3 rounded-full careers-shimmer" />
          <div className="h-3.5 w-10 rounded careers-shimmer" />
        </div>
      </div>

      <div className="max-w-293.75 mx-auto px-4 md:px-8 xl:max-w-none xl:px-[18vw] pt-1 pb-10">
        <div className="mb-8 md:mb-10 flex flex-col items-center gap-3">
          <div className="h-9 md:h-10 w-72 md:w-md rounded careers-shimmer" />
          <div className="h-4 w-64 md:w-96 rounded careers-shimmer" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          {new Array(4).fill(0).map((_, i) => (
            <div
              key={`photo-skeleton-${i}`}
              className="border border-gray-200 rounded-md overflow-hidden bg-white shadow-xs"
            >
              <div className="w-full aspect-square careers-shimmer" />
              <div className="p-4 border-t border-gray-100 flex items-center justify-between gap-4">
                <div className="h-5 w-40 rounded careers-shimmer" />
                <div className="h-8 w-20 rounded-md shrink-0 careers-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareersFormSkeleton;
