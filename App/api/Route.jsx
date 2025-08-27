import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:8000/api",
});
export const getData = () => {
  return api.get("/users");
};
export const deleteData = (id) => {
  return api.delete(`delete/user/${id}`);
};
export const postData = (data) => {
  return api.post("/user", data);
};
