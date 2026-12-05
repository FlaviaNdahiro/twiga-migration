
export const initialState = {
  user: {
    id: 1,
    name: "Flavia",
    role: "student",
  },

  theme: "light",

  subjects: [
    { id: 1, name: "Mathematics", color: "#6366f1" },
    { id: 2, name: "Computer Science", color: "#0d9488" },
    { id: 3, name: "English", color: "#f59e0b" },
  ],

  tasks: [
    {
      id: 1,
      title: "Complete algebra exercises",
      subjectId: 1,
      done: false,
      dueDate: "2026-12-05",
      createdAt: "2026-12-04",
    },
    {
      id: 2,
      title: "Review React hooks",
      subjectId: 2,
      done: true,
      dueDate: "2026-12-04",
      createdAt: "2026-12-03",
    },
    {
      id: 3,
      title: "Read English chapter 3",
      subjectId: 3,
      done: false,
      dueDate: "2026-12-06",
      createdAt: "2026-12-04",
    },
  ],

  search: "",
  filter: "all",

  timer: {
    running: false,
    startedAt: null,
    subjectId: null,
    elapsedSeconds: 0,
  },

  sessions: [],
};
