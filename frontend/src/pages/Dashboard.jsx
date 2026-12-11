import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CircleCheck,
  CirclePlus,
  CircleX,
  Clock3,
  LayoutDashboard,
  LogOut,
  Star,
  UserRound,
  Users,
} from "lucide-react";

function Dashboard({
  token,
  onLogout,
  currentPage,
  onNavigate,
  children,
}) {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/leads/dashboard/summary`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setSummary(response.data);
      } catch (error) {
        setError(error.response?.data?.message || "Could not load dashboard");
      }
    };

    loadSummary();
  }, [token]);

  const cards = [
    {
      label: "Total leads",
      value: summary?.totalLeads,
      accent: "border-l-emerald-500",
      iconColor: "text-emerald-400",
      icon: Users,
    },
    {
      label: "New",
      value: summary?.newLeads,
      accent: "border-l-sky-500",
      iconColor: "text-sky-400",
      icon: CirclePlus,
    },
    {
      label: "Interested",
      value: summary?.interestedLeads,
      accent: "border-l-amber-400",
      iconColor: "text-amber-400",
      icon: Star,
    },
    {
      label: "Pending follow-ups",
      value: summary?.pendingFollowUps,
      accent: "border-l-orange-500",
      iconColor: "text-orange-400",
      icon: Clock3,
    },
    {
      label: "Converted",
      value: summary?.convertedLeads,
      accent: "border-l-teal-400",
      iconColor: "text-teal-400",
      icon: CircleCheck,
    },
    {
      label: "Lost",
      value: summary?.lostLeads,
      accent: "border-l-rose-500",
      iconColor: "text-rose-400",
      icon: CircleX,
    },
  ];

  const navItems = [
    { label: "Overview", page: "dashboard", icon: LayoutDashboard },
    { label: "Leads", page: "leads", icon: UserRound },
    { label: "Follow-ups", page: "followups", icon: CalendarDays },
    { label: "Reports", page: "reports", icon: BarChart3 },
  ];

  return (
    <main className="min-h-screen bg-[#0b0e0d] text-[#eef2f0]">
      <div className="md:flex">
        <aside className="border-b border-[#1e2622] bg-[#111614] md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
          <div className="flex items-center justify-between px-5 py-5 md:px-6 md:py-6">
            <div className="flex items-center gap-3.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-700 text-base font-bold text-white">
                L
              </div>

              <div>
                <p className="text-base font-bold tracking-tight text-[#f4f7f5]">
                  Lead
                </p>
                <p className="text-xs font-medium text-[#7b8a82]">
                  Management system
                </p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="rounded-lg border border-[#242e29] bg-[#161c19] px-3 py-1.5 text-xs font-semibold text-[#9aa8a0] transition hover:text-white md:hidden"
            >
              Log out
            </button>
          </div>

          <nav className="flex gap-1.5 overflow-x-auto border-t border-[#1b221e] px-4 py-3 md:flex-col md:border-0 md:px-4 md:py-2">
            <p className="mb-1.5 hidden px-3 text-[11px] font-semibold uppercase tracking-wider text-[#5d6b64] md:block">
              Menu
            </p>

            {navItems.map((item) => {
              const active = currentPage === item.page;
              const Icon = item.icon;

              return (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`group flex items-center gap-3 whitespace-nowrap rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    active
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                      : "border-transparent text-[#8c9b93] hover:bg-[#171e1b] hover:text-[#f0f4f2]"
                  }`}
                >
                  <Icon
                    size={17}
                    strokeWidth={2}
                    className={`shrink-0 transition-colors ${
                      active
                        ? "text-emerald-400"
                        : "text-[#68776f] group-hover:text-emerald-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden border-t border-[#1b221e] p-4 md:mt-auto md:block">
            <button
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#8c9b93] transition hover:bg-rose-500/10 hover:text-rose-400"
            >
              <LogOut size={17} />
              <span>Log out</span>
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          {currentPage !== "dashboard" ? (
            children
          ) : (
            <div className="px-5 py-7 sm:px-8 md:px-10 md:py-8">
              <div className="mx-auto max-w-6xl">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1e2622] pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400/90">
                      {new Date().toLocaleDateString("en-IN", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </p>

                    <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#f4f7f5]">
                      Overview
                    </h1>

                    <p className="mt-1 text-sm text-[#85948c]">
                      Keep track of your leads and upcoming conversations.
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate("leads")}
                    className="rounded-xl border border-emerald-500/30 bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                  >
                    Manage leads
                  </button>
                </header>

                {error && (
                  <p className="mt-6 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
                    {error}
                  </p>
                )}

                {!summary && !error ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {[...Array(6)].map((_, index) => (
                      <div
                        key={index}
                        className="h-28 animate-pulse rounded-xl border border-[#1e2622] bg-[#111614] p-5"
                      >
                        <div className="h-3.5 w-24 rounded bg-[#1c2420]" />
                        <div className="mt-5 h-8 w-16 rounded bg-[#1c2420]" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                          <article
                            key={card.label}
                            className={`rounded-xl border border-[#1e2622] border-l-4 ${card.accent} bg-[#111614] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition hover:bg-[#141a17]`}
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-[#95a49c]">
                                {card.label}
                              </p>
                              <Icon
                                size={17}
                                strokeWidth={1.9}
                                className={card.iconColor}
                              />
                            </div>

                            <p className="mt-3 text-3xl font-bold tabular-nums text-[#f4f7f5]">
                              {card.value ?? 0}
                            </p>
                          </article>
                        );
                      })}
                    </section>

                    <section className="mt-7 rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b221e] px-6 py-4">
                        <div>
                          <h2 className="text-base font-semibold text-[#f4f7f5]">
                            Upcoming follow-ups
                          </h2>
                          <p className="mt-0.5 text-xs text-[#7b8a82]">
                            Your next scheduled conversations
                          </p>
                        </div>

                        <button
                          onClick={() => onNavigate("followups")}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#25302b] bg-[#161d1a] px-3 py-1.5 text-xs font-semibold text-emerald-400 transition hover:border-emerald-500/30 hover:bg-emerald-500/10"
                        >
                          View all
                          <ArrowRight size={14} />
                        </button>
                      </div>

                      {summary.upcomingFollowUps?.length ? (
                        <div className="divide-y divide-[#1a211e]">
                          {summary.upcomingFollowUps.map((lead) => (
                            <div
                              key={lead._id || lead.id}
                              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#151b18]"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#eef2f0]">
                                  {lead.name}
                                </p>
                                <p className="mt-1 text-xs text-[#85948c]">
                                  {lead.course}
                                  <span className="mx-1.5 text-[#3e4b44]">
                                    ·
                                  </span>
                                  {lead.mobile}
                                </p>
                              </div>

                              <div className="rounded-lg border border-[#232f29] bg-[#161e1a] px-3 py-1.5 text-right">
                                <p className="text-xs font-semibold text-emerald-400">
                                  {new Date(
                                    lead.nextFollowUpAt
                                  ).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                  })}
                                </p>
                                <p className="mt-0.5 text-[11px] text-[#85948c]">
                                  {new Date(
                                    lead.nextFollowUpAt
                                  ).toLocaleTimeString("en-IN", {
                                    hour: "numeric",
                                    minute: "2-digit",
                                  })}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="px-6 py-8 text-sm text-[#7b8a82]">
                          No upcoming follow-ups.
                        </p>
                      )}
                    </section>
                  </>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;