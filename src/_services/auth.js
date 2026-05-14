import API from "../_api";

export const login = async ({email, password}) => {
  try {
    const response = await API.post("/login", { email, password });

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));
    
    return response.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

export const register = async ({ name, email, username, password }) => {
  const response = await API.post("/register", {
    name,
    email,
    username,
    password,
  });

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
