import axios from "axios";

export async function loginUser(email, password) {
  const response = await axios.post(
    "http://localhost:5000/api/auth/login",
    { email, password }
  );

  return response.data;
}