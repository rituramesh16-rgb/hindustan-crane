import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";

import Contact from "./components/Contact";
import Footer from "./components/Footer";


import AboutPage from "./pages/AboutPage";
import Manlift from "./pages/Manlift";
import Forklift from "./pages/Forklift";
import TelescopicCrane from "./pages/TelescopicCrane";
import Safety from "./pages/Safety";

function HomePage() {

  return (
    <>
      <Hero />
      <Services />
      <Projects />
      
      <Contact />
      <Footer />
    </>
  );
}

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

  <Route
    path="/"
    element={<HomePage />}
  />

  <Route
    path="/about"
    element={<AboutPage />}
  />

  <Route
    path="/manlift"
    element={<Manlift />}
  />

  <Route
    path="/forklift"
    element={<Forklift />}
  />

  <Route
    path="/telescopic-crane"
    element={<TelescopicCrane />}
  />
  <Route
  path="/safety"
  element={<Safety />}
/>

</Routes>
    </BrowserRouter>

  );
}

export default App;