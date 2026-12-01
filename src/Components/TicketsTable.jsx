import { CARD, StatusBadge, PriorityBadge } from "./WorkspaceUI";

const COLUMNS = ["Ticket", "Subject", "Requester", "Assignee / Team", "Status", "Priority", "Due date"];

export default function TicketsTable({ rows, onOpen, emptyText }) {
  return (
    <div className={`${CARD} overflow-x-auto`}>
      <table className="w-full min-w-[860px] text-left">
        <thead>
          <tr className="bg-alt">
            {COLUMNS.map((col) => (
              <th
                key={col}
                scope="col"
                className="px-4 py-3 text-[length:var(--text-th)] font-bold tracking-wider text-muted uppercase"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-[length:var(--text-td)]">
          {rows.length === 0 ? (
            <tr className="border-t border-line">
              <td colSpan={COLUMNS.length} className="px-4 py-10 text-center text-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((t) => (
              <tr
                key={t.id}
                onClick={() => onOpen(t.id)}
                className="cursor-pointer border-t border-line transition-colors hover:bg-alt"
              >
                <td className="px-4 py-3.5">
                  <button type="button" className="link font-bold whitespace-nowrap">
                    {t.id}
                  </button>
                </td>
                <td className="px-4 py-3.5 font-bold">{t.subject}</td>
                <td className="px-4 py-3.5 whitespace-nowrap">{t.requester}</td>
                <td className="px-4 py-3.5">
                  {t.assignee ? (
                    <>
                      <span className="block">{t.assignee}</span>
                      <span className="block text-[11px] text-muted">{t.team}</span>
                    </>
                  ) : (
                    <span className="text-muted">Unassigned</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-4 py-3.5">
                  {t.priority ? <PriorityBadge priority={t.priority} /> : <span className="text-muted">—</span>}
                </td>
                <td
                  className={`px-4 py-3.5 whitespace-nowrap ${
                    t.due === "Overdue" ? "font-semibold text-rose-600 dark:text-rose-400" : "text-muted"
                  }`}
                >
                  {t.due}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}