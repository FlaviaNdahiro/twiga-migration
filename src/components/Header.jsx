
import { useApp } from "../context/AppContext";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/ui/uiSlice";

export default function Header() {
  const { state, dispatch } = useApp();

  const reduxDispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  return (
    <header className="header">
      <div className="brand">
        <span className="brand-icon">T</span>
        <div>
          <h2>Twiga</h2>
          <small>Let's learn together</small>
        </div>
      </div>

      <div className="header-actions">
        <span className="welcome">
          Hello, {state.user?.name || "Student"}
        </span>

        <button
          className="theme-button"
          onClick={() => reduxDispatch(toggleTheme())}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {state.user && (
          <button
            className="logout-button"
            onClick={() => dispatch({ type: "LOGOUT" })}
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
