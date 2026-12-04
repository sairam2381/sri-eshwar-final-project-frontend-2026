// O: Create and export your API client here when you are ready to connect a backend.
import axios from "axios";
const api = axios.create({
  baseUrl: "http://localhost:20000/api/v1",
});
export default api;
