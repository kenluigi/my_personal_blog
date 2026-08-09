import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Hobbies from "./components/Hobbies";
import Journey from "./components/Journey";
import Blog from "./components/Blog";
import BlogPost from "./components/BlogPost";
import Goals from "./components/Goals";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Hobbies />
        <Journey />
        <Blog />
        <Goals />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/blog/:id"
          element={
            <>
              <Navbar />
              <BlogPost />
              <Footer />
              <ScrollToTop />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;