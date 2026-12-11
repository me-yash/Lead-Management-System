import axios from "axios";

export async function loginUser(email, password) {
  const response = await axios.post(
   `${import.meta.env.VITE_API_URL}/api/auth/login`,
    { email, password }
  );

  return response.data;
}