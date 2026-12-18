import axios from "axios";

const API = axios.create({
  baseURL: "https://edushare-backend-bomy.onrender.com/api",
});

export default API;
