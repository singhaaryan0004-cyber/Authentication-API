import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data.user);
      } catch (err) {
        alert("Session Expired");
        navigate("/");
      }
    };

    fetchProfile();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>
      {user && (
        <>
          <h2>Welcome, {user.name}</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </>
      )}
      <hr />
      <button onClick={() => navigate("/employees")}>
        👥 View Employees
      </button>{" "}
      <button onClick={() => navigate("/change-password")}>
        🔑 Change Password
      </button>{" "}
      <button onClick={logout}>🚪 Logout</button>
    </div>
  );
}

export default Dashboard;
