
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/ui/uiSlice";
import { loggedOut } from "../features/auth/authSlice";

export default function Header() {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const user = useSelector((state) => state.auth.user);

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
          Hello, {user?.name || "Student"}
        </span>

        <button
          className="theme-button"
          onClick={() => dispatch(toggleTheme())}
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {user && (
          <button
            className="logout-button"
            onClick={() => dispatch(loggedOut())}
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
