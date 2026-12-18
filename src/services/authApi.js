
import axios from "axios";

const BASE_URL = "http://localhost:3000/users";


export const registerUser = (userData) => {
  return axios.post(BASE_URL, userData);
};


export const getUserByEmail = (email) => {
  return axios.get(`${BASE_URL}?email=${email}`);
};


export const getUserById = (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};


export const checkUsername = (username) => {
  return axios.get(`${BASE_URL}?username=${username}`);
};
