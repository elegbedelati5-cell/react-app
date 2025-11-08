import "./styles/index.css";

import Footer from "./components/global/Footer";
import Header from "./components/global/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home";
import BlogPage from "./pages/blog";
import UsersPage from "./pages/users";
import ContactPage from "./pages/contacts";
import AddBlogPage from "./pages/add-blog";
import { ToastContainer } from "react-toastify";

const App = () => {
  let username = "Dark coder";

  return (
    <div className="App">
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss={true}
        draggable={true}
        pauseOnHover={true}
      />
      <BrowserRouter>
        <Header username={username} />
        <Routes>
          <Route path="/" Component={HomePage} />
          <Route path="/blog" Component={BlogPage} />
          <Route path="/add-blog" Component={AddBlogPage} />
          <Route path="/users" Component={UsersPage} />
          <Route path="/contacts" Component={ContactPage} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
