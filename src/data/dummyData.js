// Dummy users for authentication
export const dummyUsers = [
  {
    id: 1,
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    role: "admin"
  },
  {
    id: 2,
    email: "manager@example.com",
    password: "manager123",
    name: "Project Manager",
    role: "manager"
  },
  {
    id: 3,
    email: "member@example.com",
    password: "member123",
    name: "Team Member",
    role: "member"
  }
];

// Dummy projects
export const dummyProjects = [
  {
    id: 1,
    name: "Electrical Project - Building A",
    location: "Mumbai, Maharashtra",
    type: "Electrical",
    startDate: "2025-01-01",
    endDate: "2025-06-30",
    status: "In Progress",
    progress: 45
  },
  {
    id: 2,
    name: "Civil Construction - Tower B",
    location: "Delhi, NCR",
    type: "Civil",
    startDate: "2025-02-01",
    endDate: "2025-12-31",
    status: "In Progress",
    progress: 20
  },
  {
    id: 3,
    name: "Labor Management - Site C",
    location: "Bangalore, Karnataka",
    type: "Labor",
    startDate: "2025-03-01",
    endDate: "2025-08-31",
    status: "Pending",
    progress: 5
  }
];

// Dummy tasks
export const dummyTasks = [
  {
    id: 1,
    projectId: 1,
    title: "Install main electrical panel",
    description: "Install and test the main electrical distribution panel",
    assignedTo: 3,
    assignedToName: "Team Member",
    status: "In Progress",
    priority: "High",
    dueDate: "2025-11-15"
  },
  {
    id: 2,
    projectId: 1,
    title: "Wire all floor outlets",
    description: "Complete wiring for all power outlets on floor 1-3",
    assignedTo: 3,
    assignedToName: "Team Member",
    status: "Pending",
    priority: "Medium",
    dueDate: "2025-11-20"
  },
  {
    id: 3,
    projectId: 2,
    title: "Foundation excavation",
    description: "Excavate foundation area as per plan",
    assignedTo: 3,
    assignedToName: "Team Member",
    status: "Completed",
    priority: "High",
    dueDate: "2025-11-10"
  },
  {
    id: 4,
    projectId: 2,
    title: "Pour concrete foundation",
    description: "Pour and level concrete for foundation",
    assignedTo: 3,
    assignedToName: "Team Member",
    status: "In Progress",
    priority: "High",
    dueDate: "2025-11-18"
  }
];

// Helper functions
export const getProjectById = (id) => {
  return dummyProjects.find(p => p.id === parseInt(id));
};

export const getTasksByProject = (projectId) => {
  return dummyTasks.filter(t => t.projectId === parseInt(projectId));
};

export const getTasksByUser = (userId) => {
  return dummyTasks.filter(t => t.assignedTo === parseInt(userId));
};
