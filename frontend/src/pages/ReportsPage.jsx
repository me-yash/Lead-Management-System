import { useEffect, useState } from "react";
import axios from "axios";
import {
  AlertCircle,
  BarChart3,
  CircleCheck,
  TrendingUp,
  Users,
} from "lucide-react";

function ReportsPage({ token }) {
  const [period, setPeriod] = useState("daily");
  const [report, setReport] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadReport = async () => {
      setMessage("");
      setReport(null);

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/leads/reports`,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: { period },
          }
        );

        setReport(response.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Could not load report");
      }
    };

    loadReport();
  }, [token, period]);

  const sourceEntries = report?.sourceAnalysis
    ? Object.entries(report.sourceAnalysis)
    : [];

  const totalSourceCount = sourceEntries.reduce(
    (sum, [, count]) => sum + Number(count || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#0b0e0d] px-4 py-7 text-[#eef2f0] selection:bg-emerald-500/30 selection:text-emerald-200 sm:px-7 md:px-10 md:py-9">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1e2622] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#f4f7f5] sm:text-4xl">
                Reports &amp; Analytics
              </h1>
              <p className="mt-1.5 text-sm text-[#85948c] sm:text-base">
                Lead activity, conversions and lead sources.
              </p>
            </div>

            <nav
              aria-label="Report period"
              className="inline-flex self-start rounded-xl border border-[#1e2622] bg-[#111614] p-1 sm:self-auto"
            >
              {["daily", "weekly", "monthly"].map((item) => {
                const isActive = period === item;

                return (
                  <button
                    key={item}
                    onClick={() => setPeriod(item)}
                    className={`rounded-lg border px-4 py-2 text-sm font-semibold capitalize transition ${
                      isActive
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                        : "border-transparent text-[#8c9b93] hover:bg-[#171e1b] hover:text-[#f0f4f2]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {message && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3.5 text-sm font-medium text-rose-300">
            <AlertCircle size={19} className="shrink-0 text-rose-400" />
            <span>{message}</span>
          </div>
        )}

        {!report && !message && (
          <div>
            <p className="mb-4 text-sm font-medium text-[#7b8a82]">
              Loading report...
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {[...Array(3)].map((_, index) => (
                <div
                  key={index}
                  className="h-32 animate-pulse rounded-xl border border-[#1e2622] bg-[#111614] p-5"
                >
                  <div className="h-3.5 w-28 rounded bg-[#1c2420]" />
                  <div className="mt-5 h-9 w-20 rounded bg-[#1c2420]" />
                </div>
              ))}
            </div>

            <div className="mt-6 h-64 animate-pulse rounded-xl border border-[#1e2622] bg-[#111614] p-6">
              <div className="h-4 w-36 rounded bg-[#1c2420]" />
              <div className="mt-6 space-y-4">
                <div className="h-8 w-full rounded-lg bg-[#161d1a]" />
                <div className="h-8 w-5/6 rounded-lg bg-[#161d1a]" />
                <div className="h-8 w-2/3 rounded-lg bg-[#161d1a]" />
              </div>
            </div>
          </div>
        )}

        {report && (
          <>
            <section className="grid gap-4 sm:grid-cols-3">
              <article className="rounded-xl border border-[#1e2622] border-l-4 border-l-emerald-500 bg-[#111614] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition hover:bg-[#141a17] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#95a49c]">
                    Leads in period
                  </p>
                  <Users size={18} className="text-emerald-400" />
                </div>

                <p className="mt-3 text-4xl font-bold tracking-tight tabular-nums text-[#f4f7f5]">
                  {report.totalLeads}
                </p>
                <p className="mt-1.5 text-xs font-medium capitalize text-[#7b8a82]">
                  {period} intake volume
                </p>
              </article>

              <article className="rounded-xl border border-[#1e2622] border-l-4 border-l-teal-400 bg-[#111614] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition hover:bg-[#141a17] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#95a49c]">Converted</p>
                  <CircleCheck size={18} className="text-teal-400" />
                </div>

                <p className="mt-3 text-4xl font-bold tracking-tight tabular-nums text-[#f4f7f5]">
                  {report.convertedLeads}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#7b8a82]">
                  Successful enrollments
                </p>
              </article>

              <article className="rounded-xl border border-[#1e2622] border-l-4 border-l-sky-500 bg-[#111614] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition hover:bg-[#141a17] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#95a49c]">
                    Conversion rate
                  </p>
                  <TrendingUp size={18} className="text-sky-400" />
                </div>

                <p className="mt-3 text-4xl font-bold tracking-tight tabular-nums text-[#f4f7f5]">
                  {report.conversionPercentage}%
                </p>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1a221f]">
                  <div
                    className="h-full rounded-full bg-sky-400 transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, Number(report.conversionPercentage) || 0)
                      )}%`,
                    }}
                  />
                </div>
              </article>
            </section>

            <section className="mt-7 overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b221e] bg-[#131916] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <div>
                    <h2 className="text-lg font-semibold text-[#f4f7f5]">
                      Leads by source
                    </h2>
                    <p className="text-xs text-[#7b8a82]">
                      Lead sources for the selected period
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#25302b] bg-[#161d1a] px-3 py-1 text-xs font-semibold capitalize text-[#95a49c]">
                  {period} breakdown
                </span>
              </div>

              {sourceEntries.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#232e29] bg-[#161d1a] text-emerald-400">
                    <BarChart3 size={24} strokeWidth={1.8} />
                  </div>
                  <p className="text-base font-semibold text-[#f4f7f5]">
                    No leads were added in this period.
                  </p>
                  <p className="mt-1 max-w-sm text-sm text-[#7b8a82]">
                    Switch to another time range above to inspect source
                    distribution.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#1a211e]">
                  {sourceEntries.map(([source, count]) => {
                    const numericCount = Number(count || 0);
                    const sharePercent =
                      totalSourceCount > 0
                        ? Math.round((numericCount / totalSourceCount) * 100)
                        : 0;

                    return (
                      <div
                        key={source}
                        className="px-5 py-4 transition-colors hover:bg-[#151b18] sm:px-6"
                      >
                        <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                          <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            <span className="font-semibold text-[#eef2f0]">
                              {source}
                            </span>
                          </div>

                          <div className="flex items-center gap-2.5 tabular-nums">
                            <span className="rounded-md border border-[#232f29] bg-[#161e1a] px-2 py-0.5 text-xs font-medium text-[#95a49c]">
                              {sharePercent}%
                            </span>
                            <span className="min-w-[2.5rem] text-right text-sm font-bold text-emerald-400">
                              {numericCount}
                            </span>
                          </div>
                        </div>

                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a221f]">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                            style={{ width: `${sharePercent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default ReportsPage;