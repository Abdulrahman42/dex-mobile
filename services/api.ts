import { useAuthStore } from "@/store/authStore";
import axios from "axios";

const api = axios.create({
  baseURL: "https://dex-api-dev-hbabdtfnd6encfaf.southeastasia-01.azurewebsites.net/v1",
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {

  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(
  `[API Request] ${config.method?.toUpperCase()} ${config.baseURL}${config.url} ${
    token ? "(with token)" : "(no token)"
  }`
);

  return config;
});

export default api;
