import API from "./api";

export default function Logout({ setToken }) {
  const handleLogout = async () => {
    try {
      await API.post("/logout");
      localStorage.removeItem("token"); // ✅ Remove token
      setToken(null);
      alert("Logged out successfully!");
    } catch {
      alert("Logout failed");
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
}
