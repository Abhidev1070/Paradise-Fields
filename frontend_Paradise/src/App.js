import { useState, useEffect } from "react";
import AdminLogin from "./Pages/AdminLogin";
import AdminDashboardLayout from "./Pages/AdminDashboardLayout";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // optional: keep token in sync with localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) setToken(storedToken);
  }, []);

  return (
    <div>
      {token ? (
        <AdminDashboardLayout setToken={setToken} />
      ) : (
        <AdminLogin setToken={setToken} />
      )}
    </div>
  );
}

export default App;
