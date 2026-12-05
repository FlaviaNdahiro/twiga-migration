
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addTask,
  toggleTask,
  deleteTask,
} from "../features/tasks/tasksSlice";

export default function TaskList() {
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks);
  const subjects = useSelector((state) => state.subjects);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "done" && task.done) ||
      (filter === "pending" && !task.done);

    return matchesSearch && matchesFilter;
  });

  function handleAddTask(e) {
    e.preventDefault();

    const form = e.target;
    const title = form.taskTitle.value.trim();

    if (!title) return;

    dispatch(
      addTask({
        id: Date.now(),
        title,
        subjectId: Number(form.subjectId.value),
        done: false,
        dueDate: form.dueDate.value,
        createdAt: new Date().toISOString().slice(0, 10),
      })
    );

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
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {["all", "pending", "done"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item === "done"
              ? "Completed"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          name="taskTitle"
          placeholder="What do you need to study?"
          required
        />

        <select name="subjectId" defaultValue={subjects[0]?.id}>
          {subjects.map((subject) => (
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
          <p className="empty-state">
            No tasks found. Try another search.
          </p>
        ) : (
          filteredTasks.map((task) => {
            const subject = subjects.find(
              (item) => item.id === task.subjectId
            );

            return (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => dispatch(toggleTask(task.id))}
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
                  onClick={() => dispatch(deleteTask(task.id))}
                  aria-label={`Delete ${task.title}`}
                >
                  ✕
                </button>
              </div>
            )
          })
        )}
      </div>
    </section>
  );
}
