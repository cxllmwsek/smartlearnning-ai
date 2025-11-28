import axios from "axios";

const API = "http://localhost:5000";

export const register = (data) =>
  axios.post(`${API}/register`, data);

export const login = (data) =>
  axios.post(`${API}/login`, data);

export const getCourses = () =>
  axios.get(`${API}/courses`);
