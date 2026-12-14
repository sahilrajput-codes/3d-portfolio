import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { About, Blogs, Contact, Experience, Footer, Hero, Navbar, Tech, StarsCanvas } from "./components"

const App = () => {

  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary min-h-screen">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Routes>
            <Route index path="" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Experience />} />
            <Route path="/tech" element={<Tech />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contact" element={
              <div className="relative z-0 min-h-screen">
                <Contact />
                <StarsCanvas />
              </div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App