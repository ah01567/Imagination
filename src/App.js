import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from './Components/ScrollToTop'; 
import Header from './Components/Header';
import Navbar from './Components/Navbar';
import Admin from "./Pages/Admin";
import Home from "./Pages/Home";
import Collections from "./Pages/Collections";
import CozyBox from "./Pages/CozyBox";
import BohoBox from "./Pages/BohoBox";
import GamingBox from "./Pages/GamingBox";
import GirlyBox from "./Pages/GirlyBox";
import Quiz from "./Pages/Quiz";
import ContactUs from "./Pages/ContactUs";
import About from "./Pages/About";
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Navbar />
      <Routes>
        <Route path="/admin" element={<Admin />} />

        <Route path="/" element={<Home />} />
        <Route path="/Collections" element={<Collections />} />
        <Route path="/collections/CozyBox" element={<CozyBox />} />
        <Route path="/collections/BohoBox" element={<BohoBox />} />
        <Route path="/collections/GamingBox" element={<GamingBox />} />
        <Route path="/collections/GirlyBox" element={<GirlyBox />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/contactUs" element={<ContactUs />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
