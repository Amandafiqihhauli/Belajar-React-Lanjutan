import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookCreate from "./pages/admin/books/create";
import PublicLayout from "./layouts/Public";
import Home from "./pages/public";
import Books from "./pages/public/books";
import AdminLayout from "./layouts/Admin";
import Dashboard from "./pages/admin";
import AdminBooks from "./pages/admin/books";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import AuthorIndex from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import AuthorEdit from "./pages/admin/authors/edit";
import GenreIndex from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import GenreEdit from "./pages/admin/genres/edit";
import BookEdit from "./pages/admin/books/edit";
import ShowBook from "./pages/public/books/show";
import AdminRoute from "./_middlewares/adminRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />
            <Route path="books/:id" element={<ShowBook />} />
          </Route>

          {/* AUTH */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* ADMIN */}
          <Route element={<AdminRoute />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />

              <Route path="books">
                <Route index element={<AdminBooks />} />
                <Route path="create" element={<BookCreate />} />
                <Route path=":id/edit" element={<BookEdit />} />
              </Route>

              <Route path="authors">
                <Route index element={<AuthorIndex />} />
                <Route path="create" element={<AuthorCreate />} />
                <Route path=":id/edit" element={<AuthorEdit />} />
              </Route>

              <Route path="genres">
                <Route index element={<GenreIndex />} />
                <Route path="create" element={<GenreCreate />} />
                <Route path=":id/edit" element={<GenreEdit />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
