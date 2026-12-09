"use client";

import React from "react";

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

const SOCIAL_COUNT = 3;
const DAY_COUNT = 7;
const SLOT_COUNT = 2;
const MOBILE_DAY_COUNT = 4;
const RECOMMEND_COUNT = 4;

const range = (length: number) => Array.from({ length }, (_, i) => i);

export default function DoctorDetailSkeleton() {
  return (
    <main className="min-h-screen bg-white text-[#1A1A1A]">
      <style>{shimmerStyle}</style>

      <div className="max-w-6xl mx-auto px-5 py-12 xl:max-w-none xl:px-[18vw]">
        <header className="md:pt-16 pb-12 -mt-3 md:-mt-11">
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-16 rounded doctor-shimmer" />
            <div className="h-3.5 w-3.5 rounded-full doctor-shimmer" />
            <div className="h-3.5 w-24 rounded doctor-shimmer" />
            <div className="h-3.5 w-3.5 rounded-full doctor-shimmer" />
            <div className="h-3.5 w-36 rounded doctor-shimmer" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start -mt-2 md:mt-2">
          <aside className="lg:col-span-4 lg:sticky lg:top-60 flex flex-col items-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full doctor-shimmer" />

            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="h-3 w-24 rounded doctor-shimmer" />
              <div className="flex gap-4">
                {range(SOCIAL_COUNT).map((i) => (
                  <div
                    key={`social-${i}`}
                    className="w-9 h-9 rounded-full doctor-shimmer"
                  />
                ))}
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8">
            <header className="mb-10">
              <div className="h-9 md:h-14 w-72 md:w-96 max-w-full rounded doctor-shimmer mb-3" />
              <div className="h-6 w-48 rounded doctor-shimmer" />
            </header>

            <section className="pt-5 border-t border-slate-100">
              <div className="w-full">
                <div className="h-6 w-36 rounded doctor-shimmer mb-4" />

                <div className="border border-slate-200 bg-white">
                  <div className="block md:hidden divide-y divide-slate-100">
                    {range(MOBILE_DAY_COUNT).map((i) => (
                      <div
                        key={`mobile-day-${i}`}
                        className="p-3 flex items-center justify-between"
                      >
                        <div className="h-3.5 w-20 rounded doctor-shimmer" />
                        <div className="h-3.5 w-24 rounded doctor-shimmer" />
                      </div>
                    ))}
                  </div>

                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full border-collapse table-fixed">
                      <thead>
                        <tr className="bg-slate-100">
                          {range(DAY_COUNT).map((i) => (
                            <th
                              key={`head-${i}`}
                              className="py-4 px-2 border-b border-r border-slate-200 last:border-r-0"
                            >
                              <div className="h-3 w-10 rounded bg-slate-200 mx-auto" />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {range(SLOT_COUNT).map((row) => (
                          <tr key={`row-${row}`}>
                            {range(DAY_COUNT).map((col) => (
                              <td
                                key={`cell-${row}-${col}`}
                                className="border-b border-r border-slate-100 p-3 h-20 last:border-r-0"
                              >
                                <div className="h-3 w-12 rounded doctor-shimmer mx-auto" />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-10 flex justify-end md:justify-start mb-20 md:mb-0">
                  <div className="h-[52px] w-44 rounded-full doctor-shimmer" />
                </div>
              </div>
            </section>

            <section className="mt-12 pt-8 border-t border-slate-100 mb-20 md:mb-0">
              <div className="h-5 w-64 max-w-full rounded doctor-shimmer mb-4" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {range(RECOMMEND_COUNT).map((i) => (
                  <div
                    key={`recommend-${i}`}
                    className="-mt-2 flex items-center p-3 bg-white border border-slate-100 rounded-xl"
                  >
                    <div className="w-16 h-16 rounded-full shrink-0 doctor-shimmer" />
                    <div className="ml-4 flex-1 min-w-0 space-y-2">
                      <div className="h-3.5 w-40 max-w-full rounded doctor-shimmer" />
                      <div className="h-3 w-28 max-w-full rounded doctor-shimmer" />
                    </div>
                    <div className="ml-2 h-4 w-4 rounded-full shrink-0 doctor-shimmer" />
                  </div>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
