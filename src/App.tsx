import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Models from "./pages/Models";
import ProjectDetails from "./pages/ProjectDetails";
import Analysis from "./pages/Analysis";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/models" element={<Models />} />
        <Route path="/project-details" element={<ProjectDetails />} />
        <Route path="/analysis" element={<Analysis />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
