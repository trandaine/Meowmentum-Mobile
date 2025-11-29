// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://10.0.2.2:5262/api/", 
  timeout: 10000, // optional: 10s timeout
  headers: {
    "Content-Type": "application/json",
  },
});

export const BASE_URL = "http://10.0.2.2:5262"
export default api;

  // baseURL: "https://100.10.0.91:7193/api/", // replace with your ASP.NET Core API base URL
