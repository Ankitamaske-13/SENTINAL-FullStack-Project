// import axios from 'axios';
// const API = axios.create({ baseURL: 'http://localhost:8080/api/vulnerabilities' });

// export const fetchRisks = () => API.get('/');
// export const updateRiskStatus = (id, status) => API.patch(`/${id}`, { status });

import axios from "axios";

// Add 'export' right here so other files can see it
export const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const fetchRisks = () => API.get("/vulnerabilities");

export const updateRiskStatus = (id, status) =>
  API.patch(`/vulnerabilities/${id}`, { status });

export const createRisk = (data) =>
  API.post("/vulnerabilities", data);

export const deleteRisk = (id) =>
  API.delete(`/vulnerabilities/${id}`);

export const loginUser = (credentials) => API.post("/auth/login", credentials);
export const registerUser = (userData) => API.post("/auth/register", userData);
export const getRiskById = (id) => API.get(`/vulnerabilities/${id}`);
export const updateRisk = (id, data) => API.put(`/vulnerabilities/${id}`, data);