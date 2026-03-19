import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutPage from './pages/About';
import Navbar from './components/layout/Navbar';
import Footer from './components/sections/Footer';

function App() {
  return (
    <Router>
    <div className="min-h-screen bg-surface-50 selection:bg-primary/20 selection:text-primary-dark font-body text-slate-800">
      <Navbar />
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-page" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      </div>
    </Router>
  );
}

export default App
