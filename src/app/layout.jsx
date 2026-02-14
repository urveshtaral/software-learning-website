import "../globals.css";

import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import ScrollToTop from "../components/ScrollToTop";
import { ThemeProvider } from "./api/contex/ThemeContext";

const AppLayout = ({ children }) => {
  return (
    <div className="font-poppins">
      <ThemeProvider>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </ThemeProvider>
    </div>
  );
};

export default AppLayout;
