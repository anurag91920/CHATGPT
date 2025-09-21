import { useState } from "react";
import { useNavigate } from "react-router-dom"; // for navigation
import API from "./api";
import "./Signup.css";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate(); // hook to navigate programmatically

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/signup", form);
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.error || "Signup failed");
    }
  };

  const goToLogin = () => {
    navigate("/login"); // navigate to login page
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button type="submit">Signup</button>
      </form>

      {/* Message */}
      <p>{msg}</p>

      {/* Login Button */}
      <button className="login-btn" onClick={goToLogin}>
        Already have an account? Login
      </button>
    </div>
  );
}
