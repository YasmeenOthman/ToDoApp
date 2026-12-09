import { BrowserRouter, Route, Routes } from "react-router-dom";
import Task from "./components/task/Task.jsx";
import Login from "./components/login-register/login.jsx";
import SignUp from "./components/login-register/register.jsx";
import Nav from "./components/NavBar/Nav.jsx";
import HomePage from "./components/Pages/Home.jsx";
import NotFoundPage from "./components/Pages/NotFoundPage.jsx";
import Footer from "./components/footer/footer.jsx";
import AuthWrapper from "./components/AuthWrapper.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Nav />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route element={<AuthWrapper />}>
              <Route path="/task" element={<Task />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
