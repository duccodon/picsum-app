import { Routes, Route } from 'react-router-dom'
import PhotoGrid from './components/PhotoGrid'
import PhotoDetail from './components/PhotoDetail'
import Navbar from './components/NavBar'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<PhotoGrid />} />
          <Route path="/photos" element={<PhotoGrid />} />
          <Route path="/photos/:id" element={<PhotoDetail />} />
        </Routes>
      </div> 
    </>
  )
}