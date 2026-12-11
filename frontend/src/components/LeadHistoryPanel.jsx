import { useEffect, useState } from "react";
import axios from "axios";
import {
  AlertCircle,
  Check,
  CircleCheck,
  Clock3,
  X,
} from "lucide-react";

const inputStyle =
  "w-full rounded-xl border border-[#25302b] bg-[#161c19] px-3.5 py-2.5 text-sm text-[#eef2f0] outline-none transition placeholder:text-[#68776f] focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15";

const statusStyles = {
  New: "border-sky-500/25 bg-sky-500/10 text-sky-300",
  Interested: "border-amber-500/25 bg-amber-500/10 text-amber-300",
  Converted: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  Lost: "border-rose-500/25 bg-rose-500/10 text-rose-300",
};

function LeadHistoryPanel({ leadId, token, onClose }) {
  const [lead, setLead] = useState(null);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    method: "Call",
    note: "",
    followUpAt: "",
  });

  useEffect(() => {
    const loadLead = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/leads/${leadId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setLead(response.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Could not load lead");
      }
    };

    loadLead();
  }, [leadId, token]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/leads/${leadId}/interactions`,
        {
          ...form,
          followUpAt: new Date(form.followUpAt).toISOString(),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setLead(response.data.lead);
      setForm({ method: "Call", note: "", followUpAt: "" });
      setMessage("Follow-up saved");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not save follow-up");
    }
  };

  const isErrorMessage = message.toLowerCase().startsWith("could not");
  const initial = lead?.name?.charAt(0)?.toUpperCase() || "?";
  const badgeStyle =
    statusStyles[lead?.status] ||
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-300";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <section className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] text-[#eef2f0] shadow-[0_20px_50px_rgba(0,0,0,0.6)] selection:bg-emerald-500/30 selection:text-emerald-200">
        <header className="flex items-center justify-between gap-4 border-b border-[#1b221e] bg-[#131916] px-6 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25322c] bg-[#16201c] text-sm font-bold text-emerald-400">
              {initial}
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7b8a82]">
                Lead history
              </p>
              <h2 className="mt-0.5 text-lg font-bold tracking-tight text-[#f4f7f5]">
                {lead?.name || "Loading lead..."}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#25302b] bg-[#161c19] px-3 py-1.5 text-xs font-semibold text-[#9aa8a0] transition hover:border-[#313e38] hover:bg-[#1c2420] hover:text-[#f4f7f5]"
          >
            <X size={14} />
            Close
          </button>
        </header>

        <div className="overflow-y-auto p-6">
          {!lead && message && (
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm font-medium text-rose-300">
              <AlertCircle size={17} className="shrink-0" />
              {message}
            </div>
          )}

          {!lead && !message && (
            <div className="space-y-4">
              <div className="h-12 animate-pulse rounded-xl border border-[#1e2622] bg-[#131916]" />
              <div className="h-44 animate-pulse rounded-xl border border-[#1e2622] bg-[#131916]" />
            </div>
          )}

          {lead && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1e2622] bg-[#0f1412] px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-[#95a49c]">
                  <span className="font-semibold tabular-nums text-[#eef2f0]">
                    {lead.mobile}
                  </span>
                  <span className="text-[#3e4b44]">·</span>
                  <span>{lead.course}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[#7b8a82]">Status:</span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                  >
                    {lead.status}
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-5 grid gap-3.5 rounded-xl border border-[#1e2622] bg-[#131916] p-4 sm:grid-cols-2 sm:p-5"
              >
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#95a49c]">
                    Contact method
                  </label>
                  <select
                    name="method"
                    value={form.method}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option className="bg-[#161c19]">Call</option>
                    <option className="bg-[#161c19]">WhatsApp</option>
                    <option className="bg-[#161c19]">Email</option>
                    <option className="bg-[#161c19]">Meeting</option>
                    <option className="bg-[#161c19]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#95a49c]">
                    Next follow-up
                  </label>
                  <input
                    type="datetime-local"
                    name="followUpAt"
                    value={form.followUpAt}
                    onChange={handleChange}
                    required
                    className={`${inputStyle} [color-scheme:dark]`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-[#95a49c]">
                    Conversation note
                  </label>
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    placeholder="What was discussed?"
                    required
                    rows="3"
                    className={inputStyle}
                  />
                </div>

                <button className="mt-0.5 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.99] sm:col-span-2">
                  <Check size={16} />
                  Save interaction and follow-up
                </button>
              </form>

              {message && (
                <div
                  className={`mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
                    isErrorMessage
                      ? "border-rose-500/30 bg-rose-950/40 text-rose-300"
                      : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  {isErrorMessage ? (
                    <AlertCircle size={17} className="shrink-0" />
                  ) : (
                    <CircleCheck size={17} className="shrink-0" />
                  )}
                  <span>{message}</span>
                </div>
              )}

              <div className="mt-7">
                <div className="flex items-center justify-between border-b border-[#1b221e] pb-3">
                  <h3 className="text-sm font-semibold text-[#f4f7f5]">
                    Previous interactions
                  </h3>
                  <span className="rounded-full border border-[#25302b] bg-[#161d1a] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#95a49c]">
                    {lead.history?.length || 0}
                  </span>
                </div>

                {lead.history?.length ? (
                  <div className="divide-y divide-[#1a211e]">
                    {[...lead.history].reverse().map((item, index) => (
                      <article
                        key={`${item.createdAt}-${index}`}
                        className="py-4 first:pt-4 last:pb-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md border border-[#24302a] bg-[#161e1a] px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                            {item.method || "Update"}
                          </span>

                          {item.createdAt && (
                            <span className="text-xs tabular-nums text-[#7b8a82]">
                              {new Date(item.createdAt).toLocaleString()}
                            </span>
                          )}
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#cfd9d3]">
                          {item.note}
                        </p>

                        {item.followUpAt && (
                          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 text-xs font-medium tabular-nums text-sky-300">
                            <Clock3 size={14} className="text-sky-400" />
                            <span>
                              Follow-up:{" "}
                              {new Date(item.followUpAt).toLocaleString()}
                            </span>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center text-sm text-[#7b8a82]">
                    No interactions recorded yet.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default LeadHistoryPanel;