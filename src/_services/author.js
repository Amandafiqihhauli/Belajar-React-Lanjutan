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