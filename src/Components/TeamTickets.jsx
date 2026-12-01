import { useState } from "react";
import Icon from "./Icon";
import { PageHeader } from "./WorkspaceUI";
import TicketsTable from "./TicketsTable";
import { byNewest } from "./techData";

const STATUSES = ["New", "Open", "In Progress", "Resolved", "Closed"];
const PRIORITIES = ["High", "Normal", "Low"];

const SELECT = "field h-10 w-auto text-[13px]";

export default function TeamTickets({ tickets, onOpenTicket }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [team, setTeam] = useState("");

  // Team options come from the data, so a new team shows up without a code change.
  const teams = [...new Set(tickets.map((t) => t.team).filter(Boolean))].sort();

  const q = query.trim().toLowerCase();
  const rows = tickets
    .filter((t) => !q || t.id.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q))
    .filter((t) => !status || t.status === status)
    .filter((t) => !priority || t.priority === priority)
    .filter((t) => !team || t.team === team)
    .sort(byNewest);

  return (
    <>
      <PageHeader
        title="Team Tickets"
        subtitle="Search, filter and review tickets you are authorized to access."
      />

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted">
            <Icon name="search" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ticket number or subject"
            aria-label="Search ticket number or subject"
            className="field h-10 pl-10 text-[13px]"
          />
        </div>

        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={SELECT}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Filter by priority" className={SELECT}>
          <option value="">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>

        <select value={team} onChange={(e) => setTeam(e.target.value)} aria-label="Filter by team" className={SELECT}>
          <option value="">All teams</option>
          {teams.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <p className="sr-only" role="status">
        {rows.length} {rows.length === 1 ? "ticket" : "tickets"} shown
      </p>
      <TicketsTable rows={rows} onOpen={onOpenTicket} emptyText="No tickets match your filters." />
    </>
  );
}