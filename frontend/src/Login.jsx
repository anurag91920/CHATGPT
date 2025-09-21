import { useState } from "react";
import { useNavigate } from "react-router-dom"; // import navigate
import API from "./api";
import "./Login.css";

export default function Login({ setToken }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate(); // for redirect

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      setToken(res.data.token);
      localStorage.setItem("token", res.data.token); // Save token
      setMsg("Login successful!");

      // Redirect to main dashboard (Sidebar + ChatWindow)
      navigate("/dashboard"); 
    } catch (err) {
      setMsg(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button type="submit">Login</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
