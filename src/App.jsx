import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Pillar from './pages/Pillar'
import Lesson from './pages/Lesson'
import Login from './pages/Login'
import Admin from './pages/Admin'
import Help from './pages/Help'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pillar/:pillarId" element={<Pillar />} />
        <Route path="/lesson/:pillarId/:lessonId" element={<Lesson />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </div>
  )
}

export default App
