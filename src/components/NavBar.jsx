import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <Link to="/photos" className="text-2xl font-bold text-indigo-600">
          Picsum Gallery
        </Link>
      </div>
    </nav>
  )
}