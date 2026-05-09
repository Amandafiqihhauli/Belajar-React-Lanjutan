import API from "../_api";

export const getBooks = async () => {
  const { data } = await API.get("/books")
  return data.data
}

export const createBook = async (data) => {
  const response = await API.post("/books", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const showBook = async (id) => {
  try {
    const response = await API.get(`/books/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching book details:", error);
    throw error;
  }
}

export const updateBook = async (id, data) => {
  try {
    const response = await API.put(`/books/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating book:", error);
    throw error;
  }
}

export const deleteBook = async (id) => {
  const token = localStorage.getItem("token");

  try {
    const response = await API.delete(`/books/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error deleting book:", error);
    throw error;
  }
};