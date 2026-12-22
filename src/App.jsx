import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import AgriculturePage from './pages/AgriculturePage.jsx'
import HomePage from './pages/HomePage.jsx'
import MedicalPage from './pages/MedicalPage.jsx'
import TechnologyPage from './pages/TechnologyPage.jsx'
import './App.css'

function App() {
  return (
    <>
      <div className="site-shell">
        <Header />
      </div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <div className="site-shell">
                <Footer />
              </div>
            </>
          }
        />
        <Route
          path="/medical"
          element={
            <div className="site-shell">
              <MedicalPage />
              <Footer />
            </div>
          }
        />
        <Route
          path="/agriculture"
          element={
            <div className="site-shell">
              <AgriculturePage />
              <Footer />
            </div>
          }
        />
        <Route
          path="/technology"
          element={
            <div className="site-shell">
              <TechnologyPage />
              <Footer />
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
