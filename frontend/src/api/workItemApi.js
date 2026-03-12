import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.errors?.[0]?.msg
      || err.response?.data?.message
      || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export const getWorkItems = (params) => api.get("/work-items", { params });
export const getWorkItem  = (id)     => api.get(`/work-items/${id}`);
export const createWorkItem = (data) => api.post("/work-items", data);
export const updateWorkItem = (id, data) => api.put(`/work-items/${id}`, data);
export const updateStatus   = (id, status) => api.patch(`/work-items/${id}/status`, { status });
export const deleteWorkItem = (id)   => api.delete(`/work-items/${id}`);
