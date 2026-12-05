
import { Provider } from "react-redux";
import { store } from "./app/store";

import { AppProvider } from "./context/AppContext";
import Dashboard from "./components/Dashboard";

import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <AppProvider>
        <Dashboard />
      </AppProvider>
    </Provider>
  );
}

export default App;
