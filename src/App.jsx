import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"
import { useEffect, useState } from "react"


function App() {
  const [scrolled, setscrolled] = useState(false)

  useEffect(() => {
    function handlescrolle(){
      setscrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handlescrolle)
    return () => window.removeEventListener("scroll", handlescrolle)
  }, [])

  return (
   <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
     <Navbar scrolled={scrolled} />
   <Hero />
   <Features />
   <Pricing />
   <Testimonials />
   <Footer />

   </div>
  )
}

export default App
   