import axios from "../api/axios";

const login = async (email, password) => {
  const response = await axios.post("/auth/login", {
    email,
    password,
  });

  // assuming backend returns { token, user }
  if (response.data?.token) {
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
  }

  return response.data;
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export default {
  login,
  logout,
  getCurrentUser,
};
