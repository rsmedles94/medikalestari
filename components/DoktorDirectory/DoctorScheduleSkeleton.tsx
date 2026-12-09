const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const GROUPS = [
  { id: "spec-1", rows: ["doc-1", "doc-2", "doc-3", "doc-4"] },
  { id: "spec-2", rows: ["doc-5", "doc-6", "doc-7"] },
];

const LEGENDS = [
  { id: "legend-executive", width: "w-36" },
  { id: "legend-practicing", width: "w-28" },
  { id: "legend-leave", width: "w-14" },
];

const PAGES = ["p-1", "p-2", "p-3", "p-4"];

const shimmerStyle = `
  @keyframes schedule-shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  .schedule-shimmer {
    background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
    background-size: 200% 100%;
    animation: schedule-shimmer 1.6s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .schedule-shimmer { animation: none; }
  }
`;

const bar = "rounded schedule-shimmer";

function FieldSkeleton({
  labelWidth,
  className = "",
}: Readonly<{ labelWidth: string; className?: string }>) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex h-5 items-center">
        <div className={`h-3.5 ${labelWidth} ${bar}`} />
      </div>
      <div className="h-11 rounded-md border border-slate-300 bg-white" />
    </div>
  );
}

function TableSkeleton({ rows }: Readonly<{ rows: string[] }>) {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-t-4 border-slate-200 border-t-slate-300 bg-white lg:block">
      <table className="w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[24%]" />
          {DAYS.map((day) => (
            <col key={day} />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-slate-50">
            <th className="px-4 py-3 text-left">
              <div className={`h-4 w-28 ${bar}`} />
            </th>
            {DAYS.map((day) => (
              <th key={day} className="px-2 py-3">
                <div className={`mx-auto h-4 w-12 ${bar}`} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-t border-slate-200 align-top">
              <td className="px-4 py-3">
                <div className={`h-4 w-4/5 ${bar}`} />
              </td>
              {DAYS.map((day) => (
                <td key={`${row}-${day}`} className="px-2 py-3">
                  <div className={`mx-auto h-4 w-20 ${bar}`} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ListSkeleton({ rows }: Readonly<{ rows: string[] }>) {
  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-t-4 border-slate-200 border-t-slate-300 bg-white px-4 lg:hidden">
      {rows.map((row) => (
        <li key={row} className="py-3">
          <div className={`h-4 w-3/5 ${bar}`} />
          <dl className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
            {DAYS.slice(0, 4).map((day) => (
              <div key={`${row}-${day}`} className="flex justify-between gap-3">
                <dt className={`h-3.5 w-14 ${bar}`} />
                <dd className={`h-3.5 w-24 ${bar}`} />
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

export default function DoctorScheduleSkeleton() {
  return (
    <div role="status" aria-busy="true" className="w-full space-y-6">
      <style>{shimmerStyle}</style>
      <span className="sr-only">Memuat jadwal dokter...</span>

      <div aria-hidden="true" className="space-y-6">
        <div className="grid grid-cols-2 gap-4 rounded-md border border-slate-200 bg-slate-50 p-4 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
          <FieldSkeleton
            labelWidth="w-24"
            className="col-span-2 lg:col-span-1"
          />
          <FieldSkeleton labelWidth="w-16" />
          <FieldSkeleton labelWidth="w-20" />
          <div className="col-span-2 lg:col-span-1">
            <div className="h-11 w-full rounded-md schedule-shimmer lg:w-24" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <ul className="flex list-none flex-wrap items-center gap-4 p-0">
            {LEGENDS.map((legend) => (
              <li key={legend.id} className={`h-4 ${legend.width} ${bar}`} />
            ))}
          </ul>
          <div className={`h-4 w-28 ${bar}`} />
        </div>

        <div className="space-y-8">
          {GROUPS.map((group, gi) => (
            <section key={group.id} className={gi > 0 ? "hidden sm:block" : ""}>
              <div className="flex items-baseline justify-between gap-4 pb-2">
                <div className={`h-7 w-48 max-w-[60%] ${bar}`} />
              </div>

              <TableSkeleton rows={group.rows} />
              <ListSkeleton rows={group.rows.slice(0, 3)} />
            </section>
          ))}
        </div>

        <nav className="flex items-center justify-center gap-1 pt-4 sm:gap-2">
          <div className="h-11 w-11 rounded-lg border border-slate-200 sm:h-12 sm:w-12" />
          {PAGES.map((p) => (
            <div
              key={p}
              className="h-10 w-10 rounded-lg schedule-shimmer sm:h-12 sm:w-12"
            />
          ))}
          <div className="h-11 w-11 rounded-lg border border-slate-200 sm:h-12 sm:w-12" />
        </nav>
      </div>
    </div>
  );
}
