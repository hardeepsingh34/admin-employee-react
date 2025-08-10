
const employees = [
  {
    id: 1,
    firstname: "Amit",
    email: "e@e.com",
    password: "123",
    taskSummary: { active: 1, completed: 1, failed: 1, new_task: 1 },
    tasks: [
      {
        title: "Submit report",
        description: "Submit weekly performance report",
        date: "2025-07-10",
        category: "Reporting",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Team meeting",
        description: "Attend project sync-up with team",
        date: "2025-07-12",
        category: "Meetings",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Bug fix",
        description: "Fix UI bug in dashboard",
        date: "2025-07-13",
        category: "Development",
        active: false,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Client call",
        description: "Call with client to discuss feedback",
        date: "2025-07-11",
        category: "Communication",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstname: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskSummary: { active: 2, completed: 2, failed: 0, new_task: 0 },
    tasks: [
      {
        title: "Bug fix",
        description: "Fix UI bug in dashboard",
        date: "2025-07-13",
        category: "Development",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review PR #2456",
        date: "2025-07-12",
        category: "Development",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Update docs",
        description: "Update API documentation",
        date: "2025-07-14",
        category: "Documentation",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Deployment",
        description: "Deploy patch to staging server",
        date: "2025-07-10",
        category: "DevOps",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstname: "Rahul",
    email: "employee3@example.com",
    password: "123",
    taskSummary: { active: 2, completed: 1, failed: 0, new_task: 0 },
    tasks: [
      {
        title: "Market research",
        description: "Research competitors for Q3 planning",
        date: "2025-07-13",
        category: "Research",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Strategy session",
        description: "Brainstorm campaign strategy",
        date: "2025-07-14",
        category: "Marketing",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Create campaign brief",
        description: "Draft Q3 campaign brief for review",
        date: "2025-07-15",
        category: "Marketing",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstname: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskSummary: { active: 1, completed: 2, failed: 1, new_task: 0 },
    tasks: [
      {
        title: "Inventory check",
        description: "Verify office supplies inventory",
        date: "2025-07-11",
        category: "Operations",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Vendor call",
        description: "Negotiate new vendor contract terms",
        date: "2025-07-13",
        category: "Procurement",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      },
      {
        title: "Office maintenance",
        description: "Schedule monthly maintenance",
        date: "2025-07-15",
        category: "Maintenance",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Asset audit",
        description: "Review company asset inventory",
        date: "2025-07-12",
        category: "Audit",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstname: "Karan",
    email: "employee5@example.com",
    password: "123",
    taskSummary: { active: 2, completed: 2, failed: 1, new_task: 0 },
    tasks: [
      {
        title: "Training session",
        description: "Conduct onboarding session for new hires",
        date: "2025-07-10",
        category: "HR",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Feedback forms",
        description: "Collect employee feedback",
        date: "2025-07-13",
        category: "HR",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Policy update",
        description: "Update remote work policy",
        date: "2025-07-15",
        category: "HR",
        active: true,
        new_task: true,
        completed: false,
        failed: false
      },
      {
        title: "Leave approvals",
        description: "Approve pending leave requests",
        date: "2025-07-11",
        category: "HR",
        active: false,
        new_task: false,
        completed: true,
        failed: false
      },
      {
        title: "Appraisal review",
        description: "Finalize performance reviews",
        date: "2025-07-14",
        category: "HR",
        active: false,
        new_task: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [ {
    "id": 1,
    "email": "admin@me.com",
    "password": "123",
    "firstname":"Hardeep"
  }]

  export  const setLocalStorage = () =>{
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
  }

export const getLocalStorage= () =>{
 const employees= JSON.parse( localStorage.getItem('employees'));
 const admin = JSON.parse(localStorage.getItem('admin'));

 
  return {employees, admin};
}