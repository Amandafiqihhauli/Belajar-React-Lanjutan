import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { showAuthor, updateAuthor } from "../../../_services/author";
import { useParams } from "react-router-dom";

export default function AuthorEdit() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
  });

useEffect(() => {
  const fetchAuthor = async () => {
    const data = await showAuthor(id);
    
    setFormData({
      name: data.name,
    })
  }
  fetchAuthor();
}, [id]);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
}

const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await updateAuthor(id, formData);
    navigate("/admin/authors");

  } catch (error) {
    console.log("Error updating author:", error);
  }
};

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">

        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
          Edit Author
        </h2>

        <form onSubmit={handleSubmit}>

          {/* NAME INPUT */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Author Name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Type author name..."
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg
                         focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5
                         dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>

          {/* BUTTONS */}
          <div className="flex items-center space-x-4">

            <button
              type="submit"
              className="text-white bg-indigo-700 hover:bg-indigo-800
                         focus:ring-4 focus:outline-none focus:ring-indigo-300
                         font-medium rounded-lg text-sm px-5 py-2.5"
            >
              Save
            </button>

            <button
              type="reset"
              onClick={() => setFormData({ name: "" })}
              className="text-red-600 border border-red-600 hover:bg-red-600 hover:text-white
                         focus:ring-4 focus:outline-none focus:ring-red-300
                         font-medium rounded-lg text-sm px-5 py-2.5"
            >
              Reset
            </button>

          </div>

        </form>
      </div>
    </section>
  );
}
