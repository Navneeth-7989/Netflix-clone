import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Trending from "./components/Trending"
import Reasons from "./components/Reasons"
import "./App.css"
import Footer from "./components/Footer"
import Faq from "./components/Faq"
import Signup from "./components/Signup.jsx"

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={
          <div className="bg-black text-white">
            <Navbar />
            <Trending />
            <Reasons />
            <Faq />
            <Footer />
          </div>
        } />


        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  )
}

export default App