import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9090/api/auth", // ✅ backend base URL
});

export default API;
