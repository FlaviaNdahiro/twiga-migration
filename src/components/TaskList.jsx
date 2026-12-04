
import { useApp } from "../context/AppContext";

export default function TaskList() {
  const { state, dispatch } = useApp();

  const filteredTasks = state.tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(state.search.toLowerCase());

    const matchesFilter =
      state.filter === "all" ||
      (state.filter === "done" && task.done) ||
      (state.filter === "pending" && !task.done);

    return matchesSearch && matchesFilter;
  });

  function addTask(e) {
    e.preventDefault();

    const form = e.target;
    const title = form.taskTitle.value.trim();

    if (!title) return;

    dispatch({
      type: "ADD_TASK",
      task: {
        id: Date.now(),
        title,
        subjectId: Number(form.subjectId.value),
        done: false,
        dueDate: form.dueDate.value,
        createdAt: new Date().toISOString().slice(0, 10),
      },
    });

    form.reset();
  }

  return (
    <section className="panel tasks-panel">
      <div className="section-heading">
        <div>
          <h3>My Tasks</h3>
          <p>Stay focused and get things done</p>
        </div>
        <span className="count">{filteredTasks.length}</span>
      </div>

      <input
        className="search-input"
        placeholder="Search your tasks..."
        value={state.search}
        onChange={(e) =>
          dispatch({ type: "SET_SEARCH", search: e.target.value })
        }
      />

      <div className="filters">
        {["all", "pending", "done"].map((filter) => (
          <button
            key={filter}
            className={state.filter === filter ? "active" : ""}
            onClick={() =>
              dispatch({ type: "SET_FILTER", filter })
            }
          >
            {filter === "done"
              ? "Completed"
              : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <form className="task-form" onSubmit={addTask}>
        <input
          name="taskTitle"
          placeholder="What do you need to study?"
          required
        />

        <select name="subjectId" defaultValue={state.subjects[0]?.id}>
          {state.subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <input name="dueDate" type="date" required />

        <button type="submit">+ Add task</button>
      </form>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-state">No tasks found. Try another search.</p>
        ) : (
          filteredTasks.map((task) => {
            const subject = state.subjects.find(
              (item) => item.id === task.subjectId
            );

            return (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() =>
                    dispatch({
                      type: "TOGGLE_TASK",
                      id: task.id,
                    })
                  }
                />

                <div className="task-info">
                  <span className={task.done ? "completed" : ""}>
                    {task.title}
                  </span>
                  <small>
                    {subject?.name || "No subject"} · Due {task.dueDate}
                  </small>
                </div>

                <button
                  className="delete-button"
                  onClick={() =>
                    dispatch({ type: "DELETE_TASK", id: task.id })
                  }
                  aria-label={`Delete ${task.title}`}
                >
                  ✕
                </button>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
