import { useState } from "react";
import WorkspaceLayout from "./WorkspaceLayout";
import { TECH_NAV } from "./workspaceNav";
import MyWorkspace from "./MyWorkspace";
import TeamTickets from "./TeamTickets";
import ChangeRequest from "./ChangeRequest";
import TicketDetails from "./TicketDetails";
import Notifications from "./Notifications";
import Profile from "./Profile";
import {
  initialTechTickets,
  initialTechNotifications,
  initialTechProfile,
  initialChangeRequests,
  workloadSummary,
} from "./techData";

export default function TechWorkspace({ user, theme, onToggleTheme, onSignOut }) {
  const [page, setPage] = useState("My Workspace");
  const [cameFrom, setCameFrom] = useState("My Workspace");
  const [selectedId, setSelectedId] = useState(null);
  const [tickets, setTickets] = useState(initialTechTickets);
  const [notifications, setNotifications] = useState(initialTechNotifications);
  const [profile, setProfile] = useState(initialTechProfile);
  const [changeRequests, setChangeRequests] = useState(initialChangeRequests);

  const goTo = (next) => {
    setPage(next);
    window.scrollTo(0, 0);
  };

  // Remember where the ticket was opened from so Back returns there.
  const openTicket = (id) => {
    setSelectedId(id);
    setCameFrom(page);
    goTo("Ticket Details");
  };

  const addComment = (id, text) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              comments: [
                ...t.comments,
                { author: profile.fullName, role: "Technician", text, time: "Just now" },
              ],
            }
          : t
      )
    );
  };

  const submitChangeRequest = (request) => {
    setChangeRequests((prev) => [
      { id: `CR-${String(prev.length + 1).padStart(4, "0")}`, status: "Pending", ...request },
      ...prev,
    ]);
  };

  const markRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const selected = tickets.find((t) => t.id === selectedId);
  const current = page === "Ticket Details" && !selected ? "My Workspace" : page;
  const unreadCount = notifications.filter((n) => !n.read).length;

  let view;
  if (current === "Team Tickets") {
    view = <TeamTickets tickets={tickets} onOpenTicket={openTicket} />;
  } else if (current === "Change Request") {
    view = (
      <ChangeRequest
        tickets={tickets}
        requests={changeRequests}
        onSubmit={submitChangeRequest}
      />
    );
  } else if (current === "Ticket Details") {
    view = (
      <TicketDetails
        key={selected.id}
        // Untriaged tickets have no priority yet.
        ticket={{ ...selected, priority: selected.priority ?? "Not set" }}
        requesterName={selected.requester}
        onBack={() => goTo(cameFrom)}
        onAddComment={addComment}
      />
    );
  } else if (current === "Notifications") {
    view = (
      <Notifications
        items={notifications}
        onMarkRead={markRead}
        onOpenTicket={openTicket}
        linkableIds={tickets.map((t) => t.id)}
      />
    );
  } else if (current === "Profile") {
    view = <Profile profile={profile} email={user.email} onSave={setProfile} />;
  } else {
    view = (
      <MyWorkspace
        tickets={tickets}
        summary={workloadSummary}
        onOpenTicket={openTicket}
        onViewTeam={() => goTo("Team Tickets")}
      />
    );
  }

  return (
    <WorkspaceLayout
      page={current}
      activeKey={current === "Ticket Details" ? cameFrom : current}
      navGroups={TECH_NAV}
      onNavigate={goTo}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onSignOut={onSignOut}
      unreadCount={unreadCount}
      userName={profile.fullName}
      avatarUrl={profile.avatarUrl}
      roleLabel="TechSupport"
    >
      {view}
    </WorkspaceLayout>
  );
}