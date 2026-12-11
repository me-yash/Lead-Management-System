import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import LeadsPage from "./pages/LeadsPage";
import ReportsPage from "./pages/ReportsPage";
import FollowUpsPage from "./pages/FollowUpsPage";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setCurrentPage("dashboard");
  };

  if (!token) {
    return <LoginPage onLogin={handleLogin} />;
  }

  let pageContent = null;

  if (currentPage === "leads") {
    pageContent = (
      <LeadsPage
        token={token}
        onBack={() => setCurrentPage("dashboard")}
      />
    );
  } else if (currentPage === "followups") {
    pageContent = (
      <FollowUpsPage
        token={token}
        onBack={() => setCurrentPage("dashboard")}
      />
    );
  } else if (currentPage === "reports") {
    pageContent = (
      <ReportsPage
        token={token}
        onBack={() => setCurrentPage("dashboard")}
      />
    );
  }

  return (
    <Dashboard
      token={token}
      onLogout={handleLogout}
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {pageContent}
    </Dashboard>
  );
}

export default App;