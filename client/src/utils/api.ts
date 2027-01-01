import axios from "axios";
import { apiUrl } from "../config/envConfig";

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
});

export default api;
