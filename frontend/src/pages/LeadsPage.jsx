import { useEffect, useState } from "react";
import axios from "axios";
import {
  AlertCircle,
  Check,
  CalendarDays,
  Edit,
  FilterX,
  History,
  Phone,
  Plus,
  Search,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import LeadHistoryPanel from "../components/LeadHistoryPanel";

const emptyForm = {
  name: "",
  mobile: "",
  course: "",
  source: "Website",
  status: "New",
};

const initialFilters = {
  search: "",
  status: "",
  source: "",
  from: "",
  to: "",
};

const inputStyle =
  "w-full rounded-xl border border-[#25302b] bg-[#161c19] px-3.5 py-2.5 text-sm text-[#eef2f0] outline-none transition placeholder:text-[#68776f] focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15";

const statusStyles = {
  New: "border-sky-500/25 bg-sky-500/10 text-sky-300",
  Interested: "border-amber-500/25 bg-amber-500/10 text-amber-300",
  Converted: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  Lost: "border-rose-500/25 bg-rose-500/10 text-rose-300",
};

function LeadsPage({ token }) {
  const [leads, setLeads] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingLead, setEditingLead] = useState(null);
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/leads`, {
          headers: { Authorization: `Bearer ${token}` },
          params: filters,
        });

        setLeads(response.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Could not load leads");
      }
    };

    fetchLeads();
  }, [token, refreshKey, filters]);

  const handleFormChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleFilterChange = (event) => {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      if (editingLead) {
        await axios.patch(
          `${import.meta.env.VITE_API_URL}/api/leads/${editingLead._id || editingLead.id}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMessage("Lead updated successfully");
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/leads`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessage("Lead added successfully");
      }

      setForm(emptyForm);
      setEditingLead(null);
      setRefreshKey((key) => key + 1);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not save lead");
    }
  };

  const startEditing = (lead) => {
    setEditingLead(lead);
    setForm({
      name: lead.name || "",
      mobile: lead.mobile || "",
      course: lead.course || "",
      source: lead.source || "Other",
      status: lead.status || "New",
    });
    setMessage("");
  };

  const cancelEditing = () => {
    setEditingLead(null);
    setForm(emptyForm);
    setMessage("");
  };

  const handleDelete = async (lead) => {
    if (!window.confirm(`Remove ${lead.name} from the lead list?`)) {
      return;
    }

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/leads/${lead._id || lead.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Lead removed from the list");
      setRefreshKey((key) => key + 1);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not delete lead");
    }
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const isErrorMessage = message.toLowerCase().startsWith("could not");

  return (
    <main className="min-h-screen bg-[#0b0e0d] px-4 py-7 text-[#eef2f0] selection:bg-emerald-500/30 selection:text-emerald-200 sm:px-7 md:px-10 md:py-9">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 border-b border-[#1e2622] pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[#f4f7f5] sm:text-4xl">
            Leads
          </h1>
          <p className="mt-1.5 text-sm text-[#85948c] sm:text-base">
            Add, find, and manage your lead records.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mb-7 overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
        >
          <div className="flex items-center gap-3 border-b border-[#1b221e] bg-[#131916] px-5 py-4 sm:px-6">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                editingLead
                  ? "border-amber-500/25 bg-amber-500/10 text-amber-400"
                  : "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
              }`}
            >
              {editingLead ? <Edit size={17} /> : <UserPlus size={18} />}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#f4f7f5]">
                {editingLead ? "Edit lead" : "Add a lead"}
              </h2>
              <p className="text-xs text-[#7b8a82]">
                {editingLead
                  ? "Update the details for this lead."
                  : "Enter the contact details to add a new lead."}
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-2 lg:grid-cols-4">
            <label className="text-xs font-semibold text-[#95a49c]">
              Full name
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="e.g. Aarav Sharma"
                required
                className={`${inputStyle} mt-1.5`}
              />
            </label>

            <label className="text-xs font-semibold text-[#95a49c]">
              Mobile number
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={handleFormChange}
                placeholder="10-digit mobile number"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                title="Enter a 10-digit mobile number"
                required
                className={`${inputStyle} mt-1.5 tabular-nums`}
              />
            </label>

            <label className="text-xs font-semibold text-[#95a49c]">
              Course or service
              <input
                name="course"
                value={form.course}
                onChange={handleFormChange}
                placeholder="e.g. Full Stack Web Dev"
                required
                className={`${inputStyle} mt-1.5`}
              />
            </label>

            <label className="text-xs font-semibold text-[#95a49c]">
              Lead source
              <select
                name="source"
                value={form.source}
                onChange={handleFormChange}
                className={`${inputStyle} mt-1.5`}
              >
                <option className="bg-[#161c19]">Website</option>
                <option className="bg-[#161c19]">Referral</option>
                <option className="bg-[#161c19]">Social Media</option>
                <option className="bg-[#161c19]">Walk-in</option>
                <option className="bg-[#161c19]">Other</option>
              </select>
            </label>

            {editingLead && (
              <label className="text-xs font-semibold text-[#95a49c]">
                Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleFormChange}
                  className={`${inputStyle} mt-1.5`}
                >
                  <option className="bg-[#161c19]">New</option>
                  <option className="bg-[#161c19]">Interested</option>
                  <option className="bg-[#161c19]">Converted</option>
                  <option className="bg-[#161c19]">Lost</option>
                </select>
              </label>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1 md:col-span-2 lg:col-span-4">
              <button className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500">
                {editingLead ? <Check size={16} /> : <Plus size={16} />}
                {editingLead ? "Save changes" : "Add lead"}
              </button>

              {editingLead && (
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#25302b] bg-[#161c19] px-5 py-2.5 text-sm font-semibold text-[#9aa8a0] transition hover:bg-[#1b231f] hover:text-white"
                >
                  <X size={16} />
                  Cancel
                </button>
              )}
            </div>

            {message && (
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium md:col-span-2 lg:col-span-4 ${
                  isErrorMessage
                    ? "border-rose-500/30 bg-rose-950/40 text-rose-300"
                    : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                }`}
              >
                {isErrorMessage ? (
                  <AlertCircle size={17} />
                ) : (
                  <Check size={17} />
                )}
                <span>{message}</span>
              </div>
            )}
          </div>
        </form>

        <section className="overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b221e] bg-[#131916] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Users size={18} className="text-emerald-400" />
              <div>
                <h2 className="text-lg font-semibold text-[#f4f7f5]">
                  All leads
                </h2>
                <p className="text-xs text-[#7b8a82]">
                  Filter by name, status, source, or date range
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-[#25302b] bg-[#161d1a] px-3 py-1 text-xs font-semibold text-[#95a49c]">
                {leads.length} matching records
              </span>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#25302b] bg-[#161c19] px-3 py-1.5 text-xs font-semibold text-[#9aa8a0] transition hover:bg-[#1b231f] hover:text-white"
              >
                <FilterX size={14} />
                Clear filters
              </button>
            </div>
          </div>

          <div className="border-b border-[#1b221e] bg-[#0f1412] px-5 py-4 sm:px-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
              <div className="relative sm:col-span-2 lg:col-span-4">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68776f]"
                />
                <input
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Search by name, mobile, course..."
                  className={`${inputStyle} pl-10`}
                />
              </div>

              <div className="lg:col-span-2">
                <select
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                  className={inputStyle}
                >
                  <option value="" className="bg-[#161c19]">All statuses</option>
                  <option value="New" className="bg-[#161c19]">New</option>
                  <option value="Interested" className="bg-[#161c19]">Interested</option>
                  <option value="Converted" className="bg-[#161c19]">Converted</option>
                  <option value="Lost" className="bg-[#161c19]">Lost</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <select
                  name="source"
                  value={filters.source}
                  onChange={handleFilterChange}
                  className={inputStyle}
                >
                  <option value="" className="bg-[#161c19]">All sources</option>
                  <option value="Website" className="bg-[#161c19]">Website</option>
                  <option value="Referral" className="bg-[#161c19]">Referral</option>
                  <option value="Social Media" className="bg-[#161c19]">Social Media</option>
                  <option value="Walk-in" className="bg-[#161c19]">Walk-in</option>
                  <option value="Other" className="bg-[#161c19]">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:col-span-4">
  {[
    { name: "from", label: "From" },
    { name: "to", label: "To" },
  ].map(({ name, label }) => (
    <label
      key={name}
      className="group relative block min-w-0"
      aria-label={`${label} date`}
    >
      <div
        className={`${inputStyle} flex items-center justify-between group-focus-within:border-emerald-500/50 group-focus-within:ring-2 group-focus-within:ring-emerald-500/15`}
      >
        <span className={filters[name] ? "text-[#eef2f0]" : "text-[#68776f]"}>
          {filters[name]
            ? new Date(`${filters[name]}T00:00:00`).toLocaleDateString("en-IN")
            : label}
        </span>
        <CalendarDays size={16} className="text-[#85948c]" />
      </div>

      <input
        type="date"
        name={name}
        value={filters[name]}
        onChange={handleFilterChange}
        aria-label={`${label} date`}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </label>
  ))}
</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="border-b border-[#1b221e] bg-[#131916] text-[11px] font-semibold uppercase tracking-wider text-[#7b8a82]">
                <tr>
                  <th className="py-3.5 pl-6 pr-4">Name</th>
                  <th className="px-4 py-3.5">Mobile</th>
                  <th className="px-4 py-3.5">Course / service</th>
                  <th className="px-4 py-3.5">Source</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="py-3.5 pl-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#1a211e]">
                {leads.map((lead) => {
                  const initial = lead.name?.charAt(0)?.toUpperCase() || "?";
                  const badgeStyle =
                    statusStyles[lead.status] ||
                    "border-emerald-500/25 bg-emerald-500/10 text-emerald-300";

                  return (
                    <tr
                      key={lead._id || lead.id}
                      className="transition-colors hover:bg-[#151b18]"
                    >
                      <td className="py-4 pl-6 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#25322c] bg-[#16201c] text-xs font-bold text-emerald-400">
                            {initial}
                          </div>
                          <span className="font-semibold text-[#eef2f0]">
                            {lead.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 font-medium tabular-nums text-[#95a49c]">
                          <Phone size={14} className="text-[#68776f]" />
                          {lead.mobile}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-[#b5c4bc]">
                        {lead.course}
                      </td>

                      <td className="px-4 py-4 text-[#8c9b93]">
                        {lead.source}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      <td className="py-4 pl-4 pr-6 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => startEditing(lead)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#25302b] bg-[#161c19] px-2.5 py-1.5 text-xs font-semibold text-[#c4d1ca] transition hover:bg-[#1c2420] hover:text-white"
                          >
                            <Edit size={14} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedLeadId(lead._id || lead.id)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#25302b] bg-[#161d1a] px-2.5 py-1.5 text-xs font-semibold text-emerald-400 transition hover:border-emerald-500/30 hover:bg-emerald-500/10"
                          >
                            <History size={14} />
                            History / Follow-up
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(lead)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {leads.length === 0 && (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <Users size={26} className="mb-3 text-emerald-400" />
                <p className="text-base font-semibold text-[#f4f7f5]">
                  No matching leads.
                </p>
                <p className="mt-1 max-w-sm text-sm text-[#7b8a82]">
                  Try adjusting your search or clearing active filters.
                </p>
              </div>
            )}
          </div>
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

export default LeadsPage;