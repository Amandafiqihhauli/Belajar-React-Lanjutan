import API from "../_api";

export const getAuthors = async () => {
  const { data } = await API.get("/authors");
  return data.data;
};

export const createAuthor = async (data) => {
  const token = localStorage.getItem("token")

  const response = await API.post("/authors", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  return response.data
}

export const showAuthor = async (id) => {
  try {
    const response = await API.get(`/authors/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching author:", error);
    throw error;
  }
};

export const updateAuthor = async (id, data) => {
  try {
    const response = await API.put(`/authors/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating author:", error);
    throw error;
  }
};

export const deleteAuthor = async (id) => {
  const response = await API.delete(`/authors/${id}`);
  return response.data;
}