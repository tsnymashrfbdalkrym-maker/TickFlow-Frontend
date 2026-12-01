// Sample data for the TechSupport workspace. Each export maps to something a
// backend would return, so swapping in API calls only touches this file and
// TechWorkspace.jsx.

// The signed-in technician. "My assigned tickets" matches on this name.
export const TECHNICIAN = "Omar Adel";

export const ACTIVE_STATUSES = ["New", "Open", "In Progress"];
export const CLOSED_STATUSES = ["Closed", "Cancelled"];
export const CHANGE_CATEGORIES = ["Accounts & Access", "Software", "Network"];

export const byNewest = (a, b) => b.id.localeCompare(a.id);

export const initialTechProfile = {
  fullName: "Omar Adel",
  jobTitle: "IT Support Technician",
  phone: "+20 100 000 0000",
  location: "Cairo, Egypt",
  avatarUrl: "",
};

// Aggregate counts for the stat cards. A backend would compute these across
// the technician's whole workload, which is why they are larger than the
// handful of tickets in the sample list below.
export const workloadSummary = {
  assigned: 12,
  newToday: 3,
  inProgress: 7,
  dueToday: 2,
  atRisk: 2,
  resolvedThisWeek: 9,
};

export const initialTechTickets = [
  {
    id: "TCK-000125",
    subject: "Unable to access company email",
    requester: "Mariam Hassan",
    assignee: "Omar Adel",
    team: "IT Support",
    status: "In Progress",
    priority: "High",
    due: "Today, 4:30 PM",
    atRisk: true,
    category: "Accounts & Access",
    created: "18 Nov 2026",
    description:
      "I cannot sign in to my company email account. The page keeps returning an authentication error even after resetting my password.",
    firstResponseDue: "Today, 4:30 PM",
    resolutionDue: "20 Nov 2026",
    comments: [
      {
        author: "Mariam Hassan",
        role: "Requester",
        text: "I have tried from both the browser and Outlook app, but the issue is still happening.",
      },
      {
        author: "Omar Adel",
        role: "Technician",
        text: "Thanks for the details. I am checking the account sign-in logs and will update you shortly.",
      },
    ],
    history: [
      { label: "In Progress", by: "Omar Adel", when: "Today, 10:42 AM" },
      { label: "Open · Assigned", by: "System", when: "Today, 9:15 AM" },
      { label: "Ticket created", by: "Mariam Hassan", when: "Yesterday" },
    ],
  },
  {
    id: "TCK-000124",
    subject: "Request for new monitor",
    requester: "Ahmed Samir",
    assignee: "Salma Nabil",
    team: "Hardware",
    status: "Open",
    priority: "Normal",
    due: "Tomorrow",
    category: "Hardware",
    created: "19 Nov 2026",
    description:
      "My monitor flickers and has a dead strip down the left side. I would like a replacement, 24 inch or larger if possible.",
    firstResponseDue: "Met",
    resolutionDue: "Tomorrow, 5:00 PM",
    comments: [
      {
        author: "Ahmed Samir",
        role: "Requester",
        text: "The flickering started last week and gets worse after about an hour.",
      },
    ],
    history: [
      { label: "Open · Assigned", by: "System", when: "Yesterday, 2:10 PM" },
      { label: "Ticket created", by: "Ahmed Samir", when: "19 Nov 2026" },
    ],
  },
  {
    id: "TCK-000121",
    subject: "VPN connection keeps dropping",
    requester: "Abdelrahman M.",
    assignee: "Youssef Ali",
    team: "Network",
    status: "Resolved",
    priority: "High",
    due: "—",
    category: "Network",
    created: "14 Nov 2026",
    description:
      "The VPN disconnects every ten to fifteen minutes when I work from home, which interrupts file transfers.",
    firstResponseDue: "Met",
    resolutionDue: "—",
    comments: [
      {
        author: "Youssef Ali",
        role: "Technician",
        text: "We updated the VPN client and adjusted the keep-alive setting on your profile. Let us know if it drops again.",
      },
    ],
    history: [
      { label: "Resolved", by: "Youssef Ali", when: "Yesterday, 4:05 PM" },
      { label: "In Progress", by: "Youssef Ali", when: "17 Nov 2026" },
      { label: "Ticket created", by: "Abdelrahman M.", when: "14 Nov 2026" },
    ],
  },
  {
    id: "TCK-000118",
    subject: "Printer not responding on floor 2",
    requester: "Nour Tarek",
    assignee: null,
    team: null,
    status: "New",
    priority: null,
    due: "Not started",
    category: "Hardware",
    created: "Today",
    description:
      "The shared printer on the second floor shows as offline for everyone on our team. Restarting it did not help.",
    firstResponseDue: "—",
    resolutionDue: "—",
    comments: [],
    history: [{ label: "Ticket created", by: "Nour Tarek", when: "Today, 8:50 AM" }],
  },
  {
    id: "TCK-000116",
    subject: "Install design software",
    requester: "Omar Fathy",
    assignee: "Mona Khaled",
    team: "IT Support",
    status: "Closed",
    priority: "Low",
    due: "—",
    category: "Software",
    created: "10 Nov 2026",
    description: "Please install the design suite on my workstation. My manager has approved the license.",
    firstResponseDue: "Met",
    resolutionDue: "—",
    comments: [],
    history: [
      { label: "Closed", by: "System", when: "15 Nov 2026" },
      { label: "Ticket created", by: "Omar Fathy", when: "10 Nov 2026" },
    ],
  },
  {
    id: "TCK-000112",
    subject: "Shared drive access denied",
    requester: "Karim Fouad",
    assignee: "Salma Nabil",
    team: "IT Support",
    status: "Open",
    priority: "Normal",
    due: "Overdue",
    category: "Accounts & Access",
    created: "16 Nov 2026",
    description:
      "I lost access to the finance shared drive after the permissions update. I need it to close out the month.",
    firstResponseDue: "Yesterday, 5:00 PM (missed)",
    resolutionDue: "Today, 5:00 PM",
    comments: [],
    history: [
      { label: "Open · Assigned", by: "System", when: "16 Nov 2026" },
      { label: "Ticket created", by: "Karim Fouad", when: "16 Nov 2026" },
    ],
  },
];

export const initialTechNotifications = [
  {
    id: 1,
    title: "Ticket assigned to you",
    body: "TCK-000125 has been assigned to Omar Adel.",
    time: "2 min ago",
    read: false,
  },
  {
    id: 2,
    title: "SLA breach alert",
    body: "TCK-000112 has exceeded its first response target.",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    title: "Change request pending",
    body: "A priority change request needs your review.",
    time: "3 hours ago",
    read: false,
  },
];

// At most one Pending request per ticket (enforced in ChangeRequest.jsx).
export const initialChangeRequests = [
  {
    id: "CR-0001",
    ticketId: "TCK-000112",
    priority: "High",
    category: null,
    reason: "First response target was missed and the requester is blocked on month-end work.",
    status: "Pending",
  },
];