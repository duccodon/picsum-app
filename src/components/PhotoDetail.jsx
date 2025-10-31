import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'

export default function PhotoDetail() {
  const { id } = useParams()
  const [photo, setPhoto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const res = await fetch(`https://picsum.photos/id/${id}/info`)
        
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error('Photo not found')
          }
          throw new Error('Failed to load photo')
        }

        const data = await res.json()
        setPhoto(data)
      } catch (err) {
        setError(err.message || 'Failed to load photo details')
      } finally {
        setLoading(false)
      }
    }

    fetchPhoto()
  }, [id])

  if (loading) return <LoadingSpinner />
  if (error) return <div className="text-center text-red-600 py-8">{error}</div>
  if (!photo) return null

  const fullImage = `https://picsum.photos/id/${photo.id}/800/600`

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/photos"
        className="inline-block mb-6 text-indigo-600 hover:underline font-medium"
      >
        ← Back to Gallery
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="relative">
          <img
            src={fullImage}
            alt={`Photo by ${photo.author}`}
            className="w-full h-auto max-h-screen object-contain bg-gray-50"
          />
        </div>

        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">
            Photo by <span className="text-indigo-600">{photo.author}</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <p><strong>ID:</strong> {photo.id}</p>
            <p><strong>Dimensions:</strong> {photo.width} × {photo.height} px</p>
          </div>

          <p>
            <strong>Download:</strong>{' '}
            <a
              href={photo.download_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline break-all text-sm"
            >
              {photo.download_url}
            </a>
          </p>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="italic text-gray-600">
              Lorem Picsum provides random placeholder images. No real description available.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}