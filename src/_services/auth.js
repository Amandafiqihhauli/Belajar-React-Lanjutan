import API from "../_api";

export const login = async (data) => {
  const response = await API.post("/login", data);

  localStorage.setItem("token", response.data.token);
  localStorage.setItem("user", JSON.stringify(response.data.user));

  return response.data;
}

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}