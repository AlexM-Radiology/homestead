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
    <div className="site-shell">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <Footer />
            </>
          }
        />
        <Route
          path="/medical"
          element={<><MedicalPage /><Footer /></>}
        />
        <Route
          path="/agriculture"
          element={<><AgriculturePage /><Footer /></>}
        />
        <Route
          path="/technology"
          element={<><TechnologyPage /><Footer /></>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
