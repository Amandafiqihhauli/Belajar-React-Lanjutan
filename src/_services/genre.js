import API from "../_api";

export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return data.data
}

export const createGenre = async (data) => {
  const token = localStorage.getItem("token")

  const response = await API.post("/genres", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  return response.data
}

export const showGenre = async (id) => {
  try {
    const response = await API.get(`/genres/${id}`);
    return response.data.data;
  } catch (error) {
    console.log("Error fetching genre:", error);
  }
};

export const updateGenre = async (id, data) => {
  try {
    const response = await API.put(`/genres/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating genre:", error);
    throw error;
  }
};

export const deleteGenre = async (id) => {
  const response = await API.delete(`/genres/${id}`);
  return response.data;
}