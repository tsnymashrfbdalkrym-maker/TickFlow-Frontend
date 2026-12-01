import { CARD, PageHeader, StatCard, AtRiskBadge } from "./WorkspaceUI";
import TicketsTable from "./TicketsTable";
import { TECHNICIAN, CLOSED_STATUSES, byNewest } from "./techData";

export default function MyWorkspace({ tickets, summary, onOpenTicket, onViewTeam }) {
  const mine = tickets
    .filter((t) => t.assignee === TECHNICIAN && !CLOSED_STATUSES.includes(t.status))
    .sort(byNewest);
  const queue = mine.filter((t) => t.atRisk);

  return (
    <>
      <PageHeader
        title="My Workspace"
        subtitle="Your assigned workload and tickets requiring attention."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Assigned to me"
          value={summary.assigned}
          hint={`${summary.newToday} new today`}
          icon="tickets"
        />
        <StatCard
          label="In progress"
          value={summary.inProgress}
          hint={`${summary.dueToday} due today`}
          icon="clock"
        />
        <StatCard label="At risk" value={summary.atRisk} hint="Review SLA" icon="flag" />
        <StatCard label="Resolved this week" value={summary.resolvedThisWeek} icon="check" />
      </div>

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-[length:var(--text-h2)] font-bold">My assigned tickets</h2>
        <button type="button" onClick={onViewTeam} className="btn btn-secondary h-9 px-3 text-xs">
          View team tickets
        </button>
      </div>
      <TicketsTable rows={mine} onOpen={onOpenTicket} emptyText="No tickets are assigned to you." />

      <h2 className="mt-8 mb-3 text-[length:var(--text-h2)] font-bold">Work queue</h2>
      <div className={`${CARD} overflow-hidden`}>
        {queue.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted">Nothing at risk right now.</p>
        ) : (
          <ul className="divide-y divide-line">
            {queue.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => onOpenTicket(t.id)}
                  className="flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-alt"
                >
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold">
                      {t.id} · {t.subject}
                    </span>
                    <span className="block text-xs text-muted">
                      {t.priority ? `${t.priority} priority` : "Priority not set"} · First response due{" "}
                      {t.firstResponseDue}
                    </span>
                  </span>
                  <AtRiskBadge />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}