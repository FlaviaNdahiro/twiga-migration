
import { useApp } from "../context/AppContext";
import { useSelector } from "react-redux";

import { selectCompletedCount } from "../features/tasks/tasksSelectors";

import Header from "./Header";
import SubjectList from "./SubjectList";
import TaskList from "./TaskList";
import Timer from "./Timer";
import SessionHistory from "./SessionHistory";

export default function Dashboard() {
  const { state } = useApp();

  // Get tasks from Redux
  const tasks = useSelector((state) => state.tasks);

  // Get completed task count using a memoized selector
  const completed = useSelector(selectCompletedCount);

  // Calculate dashboard statistics
  const pending = tasks.length - completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  // Get theme from Redux
  const theme = useSelector((state) => state.ui.theme);

  return (
    <div className={`app-shell ${theme}`}>
      <Header />

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <span className="eyebrow">YOUR LEARNING SPACE</span>
            <h1>
              Welcome back, {state.user?.name || "Student"}!
            </h1>
            <p>
              Small steps every day lead to big achievements.
            </p>
          </div>

          <div className="welcome-icon">🎓</div>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
            <small>All your study goals</small>
          </article>

          <article className="stat-card">
            <span>Completed</span>
            <strong>{completed}</strong>
            <small>Tasks finished</small>
          </article>

          <article className="stat-card">
            <span>Pending</span>
            <strong>{pending}</strong>
            <small>Still to complete</small>
          </article>

          <article className="stat-card">
            <span>Progress</span>
            <strong>{progress}%</strong>
            <small>Overall completion</small>
          </article>
        </section>

        <section className="content-grid">
          <div className="main-column">
            <TaskList />
            <SessionHistory />
          </div>

          <aside className="side-column">
            <Timer />
            <SubjectList />
          </aside>
        </section>

        <footer className="footer">
          Twiga Study Planner · Learn something new every day.
        </footer>
      </main>
    </div>
  );
}
