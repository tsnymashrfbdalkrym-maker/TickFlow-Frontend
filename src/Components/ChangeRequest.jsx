import { useRef, useState } from "react";
import { CARD, Field, PageHeader } from "./WorkspaceUI";
import { ACTIVE_STATUSES, CHANGE_CATEGORIES, byNewest } from "./techData";

const PRIORITIES = ["Low", "Normal", "High"];
const MAX_REASON = 500;

export default function ChangeRequest({ tickets, requests, onSubmit }) {
  // Change requests make sense on tickets that are still being worked.
  const candidates = tickets.filter((t) => ACTIVE_STATUSES.includes(t.status)).sort(byNewest);

  const [form, setForm] = useState({
    ticketId: candidates[0]?.id ?? "",
    priority: "No change",
    category: "No change",
    reason: "",
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState("");

  const ticketRef = useRef(null);
  const priorityRef = useRef(null);
  const reasonRef = useRef(null);

  const ticket = tickets.find((t) => t.id === form.ticketId);

  const update = (field) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors({});
    setDone("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};

    if (!form.ticketId) {
      next.ticket = "Select a ticket.";
    } else if (requests.some((r) => r.ticketId === form.ticketId && r.status === "Pending")) {
      next.ticket = `${form.ticketId} already has a pending change request.`;
    }
    if (form.priority === "No change" && form.category === "No change") {
      next.priority = "Choose a new priority or category to request.";
    }
    if (!form.reason.trim()) {
      next.reason = "Please explain why this change is required.";
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      const first = next.ticket ? ticketRef : next.priority ? priorityRef : reasonRef;
      first.current?.focus();
      return;
    }

    onSubmit({
      ticketId: form.ticketId,
      priority: form.priority === "No change" ? null : form.priority,
      category: form.category === "No change" ? null : form.category,
      reason: form.reason.trim(),
    });
    setDone(`Change request for ${form.ticketId} submitted. A manager will review it.`);
    setErrors({});
    setForm((f) => ({ ...f, priority: "No change", category: "No change", reason: "" }));
  };

  const wide = "min-[721px]:col-span-2";

  return (
    <>
      <PageHeader
        title="Request a change"
        subtitle="Submit a category and/or priority change after triage."
      />

      <div
        role="note"
        className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
      >
        Only one Pending change request is allowed per ticket. A reason is required (max {MAX_REASON} characters).
      </div>

      {done && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
        >
          {done}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className={`${CARD} grid grid-cols-1 gap-4 p-5 md:p-6 min-[721px]:grid-cols-2`}
      >
        <Field label="Ticket" htmlFor="ticket" required error={errors.ticket}>
          <select
            ref={ticketRef}
            id="ticket"
            value={form.ticketId}
            onChange={update("ticketId")}
            aria-required="true"
            aria-invalid={Boolean(errors.ticket)}
            aria-describedby={errors.ticket ? "ticket-error" : undefined}
            className="field"
          >
            {candidates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.id} - {t.subject}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Requested priority"
          htmlFor="reqPriority"
          error={errors.priority}
          hint={ticket ? `Currently ${ticket.priority ?? "not set"}` : undefined}
        >
          <select
            ref={priorityRef}
            id="reqPriority"
            value={form.priority}
            onChange={update("priority")}
            aria-invalid={Boolean(errors.priority)}
            aria-describedby={errors.priority ? "reqPriority-error" : "reqPriority-hint"}
            className="field"
          >
            <option>No change</option>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>

        <Field
          label="Requested category"
          htmlFor="reqCategory"
          hint={ticket ? `Currently ${ticket.category}` : undefined}
        >
          <select
            id="reqCategory"
            value={form.category}
            onChange={update("category")}
            aria-describedby="reqCategory-hint"
            className="field"
          >
            <option>No change</option>
            {CHANGE_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field
          label="Reason for change"
          htmlFor="reason"
          required
          error={errors.reason}
          hint={`${form.reason.length}/${MAX_REASON}`}
          className={wide}
        >
          <textarea
            ref={reasonRef}
            id="reason"
            value={form.reason}
            onChange={update("reason")}
            maxLength={MAX_REASON}
            rows={5}
            placeholder={`Explain why this change is required (max ${MAX_REASON} characters).`}
            aria-required="true"
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "reason-error" : "reason-hint"}
            className="field h-auto min-h-[140px] resize-y py-3"
          />
        </Field>

        <div className={`flex justify-end pt-1 ${wide}`}>
          <button type="submit" className="btn btn-primary h-9">
            Submit request
          </button>
        </div>
      </form>
    </>
  );
}