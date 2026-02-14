import { Routes, Route } from "react-router-dom";

import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToAnchor from "./components/ScrollToAnchor";
import ToasterContext from "./app/api/contex/ToasterContext";

// Home sections (combined as homepage)
import Hero from "./components/Home/Hero";
import Companies from "./components/Home/Companies";
import Courses from "./components/Home/Courses";
import Mentor from "./components/Home/Mentor";
import Testimonials from "./components/Home/Testimonials";
import Newsletter from "./components/Home/Newsletter";

// Auth
import SignIn from "./components/Auth/SignIn";
import SignUp from "./components/Auth/SignUp";
import ForgotPassword from "./components/Auth/ForgotPassword";
import ResetPassword from "./components/Auth/ResetPassword";
import MagicLink from "./components/Auth/MagicLink";

// Other
import Documentation from "./components/Documentation/Documentation";
import NotFound from "./components/NotFound";

function HomePage() {
  return (
    <>
      <Hero />
      <Companies />
      <Courses />
      <Mentor />
      <Testimonials />
      <Newsletter />
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <ScrollToTop />
      <ScrollToAnchor />
      <ToasterContext />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* Auth */}
        <Route path="/signin" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-xl shadow-lg">
              <SignIn />
            </div>
          </div>
        } />
        <Route path="/signup" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-xl shadow-lg">
              <SignUp />
            </div>
          </div>
        } />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/magic-link" element={<MagicLink />} />

        {/* Docs */}
        <Route path="/documentation" element={<Documentation />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
