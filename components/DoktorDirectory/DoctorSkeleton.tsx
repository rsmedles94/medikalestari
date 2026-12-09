"use client";

import React from "react";
import { motion } from "framer-motion";

const shimmerStyle = `
  @keyframes doctor-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  .doctor-shimmer {
    background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
    background-size: 200% 100%;
    animation: doctor-shimmer 1.6s ease-in-out infinite;
  }
`;

const DoctorSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex h-full min-h-88 flex-col items-center gap-4 rounded-none border border-slate-100 bg-white p-4 pt-6 shadow-sm md:h-fit md:min-h-60 md:flex-row md:items-start md:gap-8 md:p-8"
    >
      <style>{shimmerStyle}</style>

      <div className="h-28 w-28 shrink-0 rounded-full doctor-shimmer sm:h-36 sm:w-36 md:h-44 md:w-44" />

      <div className="flex w-full min-w-0 flex-1 flex-col md:mt-6 md:block md:space-y-4 md:pt-2">
        <div className="mb-4 w-full space-y-2 md:mb-0">
          <div className="mx-auto h-4 w-4/5 rounded doctor-shimmer md:mx-0 md:h-8 md:w-3/4" />
          <div className="mx-auto h-4 w-3/5 rounded doctor-shimmer md:hidden" />
          <div className="mx-auto mt-3 h-2.5 w-1/2 rounded doctor-shimmer md:mx-0 md:mt-0 md:h-4 md:w-1/4" />
        </div>

        <div className="mt-auto flex w-full flex-col gap-2.5 md:mt-4 md:flex-row md:items-center md:justify-start md:gap-3">
          <div className="h-9 w-full shrink-0 rounded-full doctor-shimmer md:h-11 md:w-36" />
          <div className="h-9 w-full shrink-0 rounded-full doctor-shimmer md:h-11 md:w-36" />
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorSkeleton;
