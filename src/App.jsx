import { BrowserRouter, Routes, Route } from "react-router-dom"
import BookCreate from "./pages/admin/books/create"
import PublicLayout from "./layouts/Public"
import Home from "./pages/public"
import Books from "./pages/public/books"
import AdminLayout from "./layouts/Admin"
import Dashboard from "./pages/admin"
import AdminBooks from "./pages/admin/books"
import Login from "./pages/auth/login"
import Register from "./pages/auth/register"
import AuthorIndex from "./pages/admin/authors"
import AuthorCreate from "./pages/admin/authors/create"
import GenreIndex from "./pages/admin/genres"
import GenreCreate from "./pages/admin/genres/create"



function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* PUBLIC */}
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />
          </Route>

          {/* AUTH */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* ADMIN */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="books">
              <Route index element={<AdminBooks />} />
              <Route path="create" element={<BookCreate />} />
              
            </Route>

            <Route path="authors" element={<AuthorIndex />} />
            <Route path="/admin/authors/create" element={<AuthorCreate />} />
            <Route path="genres" element={<GenreIndex />} />
            <Route path="/admin/genres/create" element={<GenreCreate />} />

          </Route>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
