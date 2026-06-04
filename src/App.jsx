import { useState } from 'react'
import './App.css'
import Navbar from './components/navBar'
import Hero from './components/hero'

import Services from './components/service'
import Testimonials from './components/testimonials'
import Footer from './components/footer'
import About from './components/about'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <Testimonials/>
      <Footer/>


    </>
  )
}

export default App
