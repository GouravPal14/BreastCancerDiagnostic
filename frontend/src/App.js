import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

import Diagnosis from "./pages/Diagnosis";

function Home() {
  return (
    <>
      <Hero />
      <About />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/diagnosis" element={<Diagnosis />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;