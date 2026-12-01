import { Routes, Route } from 'react-router-dom'
import Catalogo from './pages/Catalogo'
import Detalle from './pages/Detalle'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Catalogo />} />
      <Route path="/producto/:id" element={<Detalle />} />
    </Routes>
  )
}

export default App
