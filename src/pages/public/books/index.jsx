import { useEffect, useState } from "react";
import { getBooks } from "../../../_services/books";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await getBooks();
        setBooks(response);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, []);

  return (
    <>
      <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
        <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
          <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
            {Array.isArray(books) &&
              books.map((book) => (
                <div
                  key={book.id}
                  className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="h-56 w-full flex justify-center">
                    <img
                      src={`http://127.0.0.1:8000/storage/${book.cover}`}
                      alt={book.title}
                      className="h-full object-cover"
                    />
                  </div>

                  <div className="pt-6">
                    <h2 className="text-lg font-semibold leading-tight text-gray-900 line-clamp-2">
                      {book.title}
                    </h2>

                    <ul className="mt-3 flex items-center gap-4">
                      <li className="flex items-center gap-2 text-sm text-gray-500">
                        🚚 Fast Delivery
                      </li>

                      <li className="flex items-center gap-2 text-sm text-gray-500">
                        💳 Best Price
                      </li>
                    </ul>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <p className="text-2xl font-extrabold text-gray-900">
                        Rp{Number(book.price).toLocaleString("id-ID")}
                      </p>

                      <Link
                        to={`/books/${book.id}`}
                        className="rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-800"
                      >
                        View detail
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <div className="w-full text-center">
            <button
              type="button"
              className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-indigo-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-700"
            >
              Show more
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
