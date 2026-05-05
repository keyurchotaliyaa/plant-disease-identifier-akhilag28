import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import QuoteGenerator from "./components/QuoteGenerator";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-white">

        {/* 🔹 Top Right Navbar */}
        <div className="flex justify-end p-6 gap-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-4 py-2 rounded-lg border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white"
          >
            Signup
          </Link>
        </div>

        {/* 🔹 Routes */}
        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={
              <div className="flex items-center justify-center">
                <QuoteGenerator />
              </div>
            }
          />

          {/* Login */}
          <Route path="/login" element={<LoginForm />} />

          {/* Signup */}
          <Route path="/signup" element={<SignupForm />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;