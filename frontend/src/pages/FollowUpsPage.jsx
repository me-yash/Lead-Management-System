import { useEffect, useState } from "react";
import axios from "axios";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Phone,
} from "lucide-react";
import LeadHistoryPanel from "../components/LeadHistoryPanel";

function FollowUpsPage({ token }) {
  const [type, setType] = useState("upcoming");
  const [leads, setLeads] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState(null);

  useEffect(() => {
    const loadFollowUps = async () => {
      setMessage("");

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/leads/follow-ups`,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: { type },
          }
        );

        setLeads(response.data);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Could not load follow-ups"
        );
      }
    };

    loadFollowUps();
  }, [token, type]);

  return (
    <main className="min-h-screen bg-[#0b0e0d] px-4 py-7 text-[#eef2f0] selection:bg-emerald-500/30 selection:text-emerald-200 sm:px-7 md:px-10 md:py-9">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1e2622] pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#f4f7f5] sm:text-4xl">
                Follow-ups
              </h1>
              <p className="mt-1.5 text-sm text-[#85948c] sm:text-base">
                Track scheduled calls and prioritize overdue lead conversations.
              </p>
            </div>

            <div className="inline-flex self-start rounded-xl border border-[#1e2622] bg-[#111614] p-1 sm:self-auto">
              {["upcoming", "overdue"].map((item) => {
                const isActive = type === item;
                const isOverdueTab = item === "overdue";
                const TabIcon = isOverdueTab ? Clock3 : CalendarDays;

                return (
                  <button
                    key={item}
                    onClick={() => setType(item)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold capitalize transition ${
                      isActive
                        ? isOverdueTab
                          ? "border-amber-500/25 bg-amber-500/10 text-amber-300"
                          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                        : "border-transparent text-[#8c9b93] hover:bg-[#171e1b] hover:text-[#f0f4f2]"
                    }`}
                  >
                    <TabIcon
                      size={16}
                      className={
                        isActive
                          ? isOverdueTab
                            ? "text-amber-400"
                            : "text-emerald-400"
                          : "text-[#68776f]"
                      }
                    />
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {message && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3.5 text-sm font-medium text-rose-300">
            <AlertCircle size={19} className="shrink-0 text-rose-400" />
            <span>{message}</span>
          </div>
        )}

        <section className="overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b221e] bg-[#131916] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  type === "overdue" ? "bg-amber-400" : "bg-emerald-400"
                }`}
              />
              <h2 className="text-lg font-semibold tracking-tight text-[#f4f7f5]">
                {type === "upcoming"
                  ? "Upcoming follow-ups"
                  : "Overdue follow-ups"}
              </h2>
            </div>

            <span className="inline-flex items-center rounded-full border border-[#25302b] bg-[#161d1a] px-3 py-1 text-xs font-semibold tabular-nums text-[#95a49c]">
              {leads.length} {leads.length === 1 ? "lead" : "leads"}
            </span>
          </div>

          {leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#232e29] bg-[#161d1a] text-emerald-400">
                <CheckCircle2 size={24} strokeWidth={1.8} />
              </div>
              <p className="text-base font-semibold text-[#f4f7f5]">
                No {type} follow-ups
              </p>
              <p className="mt-1 max-w-sm text-sm text-[#7b8a82]">
                {type === "upcoming"
                  ? "You have no scheduled follow-ups lined up right now."
                  : "Great job! There are zero overdue follow-ups pending."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-sm">
                <thead className="border-b border-[#1b221e] bg-[#131916] text-[11px] font-semibold uppercase tracking-wider text-[#7b8a82]">
                  <tr>
                    <th className="py-3.5 pl-6 pr-4">Lead</th>
                    <th className="px-4 py-3.5">Mobile</th>
                    <th className="px-4 py-3.5">Course</th>
                    <th className="px-4 py-3.5">Scheduled for</th>
                    <th className="py-3.5 pl-4 pr-6 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#1a211e]">
                  {leads.map((lead) => {
                    const initial = lead.name?.charAt(0)?.toUpperCase() || "?";

                    return (
                      <tr
                        key={lead._id || lead.id}
                        className="group transition-colors duration-150 hover:bg-[#151b18]"
                      >
                        <td className="py-4 pl-6 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#25322c] bg-[#16201c] text-xs font-bold text-emerald-400">
                              {initial}
                            </div>
                            <span className="font-semibold text-[#eef2f0]">
                              {lead.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="inline-flex items-center gap-1.5 font-medium tabular-nums text-[#95a49c]">
                            <Phone size={14} className="text-[#68776f]" />
                            {lead.mobile}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="inline-flex items-center rounded-md border border-[#24302a] bg-[#161e1a] px-2.5 py-1 text-xs font-medium text-[#b5c4bc]">
                            {lead.course}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium tabular-nums ${
                              type === "overdue"
                                ? "border border-amber-500/25 bg-amber-500/10 text-amber-300"
                                : "border border-[#232f29] bg-[#161e1a] text-[#b5c4bc]"
                            }`}
                          >
                            <Clock3
                              size={14}
                              className={
                                type === "overdue"
                                  ? "text-amber-400"
                                  : "text-[#7b8a82]"
                              }
                            />
                            {new Date(lead.nextFollowUpAt).toLocaleString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                                hour: "numeric",
                                minute: "2-digit",
                              }
                            )}
                          </span>
                        </td>

                        <td className="py-4 pl-4 pr-6 text-right">
                          <button
                            onClick={() =>
                              setSelectedLeadId(lead._id || lead.id)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#25302b] bg-[#161d1a] px-3 py-1.5 text-xs font-semibold text-emerald-400 transition hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-300"
                          >
                            History / update
                            <ChevronRight size={14} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {selectedLeadId && (
        <LeadHistoryPanel
          leadId={selectedLeadId}
          token={token}
          onClose={() => setSelectedLeadId(null)}
        />
      )}
    </main>
  );
}

export default FollowUpsPage;