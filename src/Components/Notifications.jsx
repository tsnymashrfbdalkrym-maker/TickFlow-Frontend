import { CARD, PageHeader } from "./WorkspaceUI";

// split() with a capture group keeps the matches, so odd indexes are ticket numbers.
const TICKET_REF = /(TCK-\d{6})/;

function WithTicketLinks({ text, canOpen, onOpen }) {
  return (
    <>
      {text.split(TICKET_REF).map((part, i) =>
        i % 2 === 1 && canOpen(part) ? (
          <button
            key={i}
            type="button"
            onClick={() => onOpen(part)}
            className="link font-semibold"
          >
            {part}
          </button>
        ) : (
          part
        )
      )}
    </>
  );
}

// Pass onOpenTicket to make ticket numbers clickable. linkableIds limits the
// links to tickets that actually exist in the workspace.
export default function Notifications({ items, onMarkRead, onOpenTicket, linkableIds }) {
  const canOpen = (id) =>
    Boolean(onOpenTicket) && (!linkableIds || linkableIds.includes(id));

  const openFrom = (notification, ticketId) => {
    onMarkRead(notification.id);
    onOpenTicket(ticketId);
  };

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle="Updates about assignments, comments, status changes and service activity."
      />

      <div className={`${CARD} overflow-hidden`}>
        {items.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted">You’re all caught up.</p>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((n) => (
              <li key={n.id} className="flex items-start gap-3 px-5 py-4">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-transparent" : "bg-brand"}`}
                />
                <div className="min-w-0 flex-1">
                  <p className={`text-[13px] ${n.read ? "font-semibold text-muted" : "font-bold"}`}>
                    {!n.read && <span className="sr-only">Unread: </span>}
                    {n.title}
                  </p>
                  <p className="text-xs text-muted">
                    <WithTicketLinks
                      text={n.body}
                      canOpen={canOpen}
                      onOpen={(id) => openFrom(n, id)}
                    />
                  </p>
                  <p className="mt-1 text-[11px] text-muted/80">{n.time}</p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(n.id)}
                    aria-label={`Mark “${n.title}” as read`}
                    className="link shrink-0 text-xs"
                  >
                    Mark read
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}