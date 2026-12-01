// Sidebar navigation per role. `key` is also the page name shown in the breadcrumb.
export const EMPLOYEE_NAV = [
  {
    label: "Employee workspace",
    items: [
      { key: "My Requests", icon: "tickets" },
      { key: "Create Ticket", icon: "plus" },
      { key: "Profile", icon: "user" },
    ],
  },
  {
    label: "Workspace",
    items: [{ key: "Notifications", icon: "bell" }],
  },
];

export const TECH_NAV = [
  {
    label: "TechSupport workspace",
    items: [
      { key: "My Workspace", icon: "grid" },
      { key: "Team Tickets", icon: "tickets" },
      { key: "Change Request", icon: "arrowUpRight" },
      { key: "Profile", icon: "user" },
    ],
  },
  {
    label: "Workspace",
    items: [{ key: "Notifications", icon: "bell" }],
  },
];