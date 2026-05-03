import API from "../_api";

export const getBooks = async () => {
  const { data } = await API.get("/books")
  return data.data
}

export const createBook = async (data) => {
  const token = localStorage.getItem("token")

  const response = await API.post("/books", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  return response.data
}