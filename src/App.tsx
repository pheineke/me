import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Home from './components/Home.tsx'
import Timeline from './components/Timeline.tsx'
import Projects from './components/Projects.tsx'
import Contact from './components/Contact.tsx'

function Header() {
  return (
    <header id="appHeader">
      <nav>
        <Link id="homeLink" to='/'>
          <img src="https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Logo" />
        </Link>
        <Link to='/timeline'>Timeline</Link>
        <Link to='/projects'>Projects</Link>
        <Link to='/contact'>Contact</Link>
      </nav>
    </header>
  )
}


function App() {
  return (
    <Router>
      <div id="appContainer">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  )
}



export default App
