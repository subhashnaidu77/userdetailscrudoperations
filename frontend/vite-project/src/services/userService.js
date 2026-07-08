import axios from "axios";

const API = "http://localhost:8000/api/users";

export const addUser = async (userData) => {

  return await axios.post(
    `${API}/add-user`,
    userData
  );

};