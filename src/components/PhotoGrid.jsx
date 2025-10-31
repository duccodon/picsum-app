import { useRef } from 'react'
import PhotoCard from './PhotoCard'
import LoadingSpinner from './LoadingSpinner'
import useInfiniteScroll from '../hooks/useInfiniteScroll'

const fetchPhotos = async (page) => {
  const limit = 12
  const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export default function PhotoGrid() {
  const { data: photos, loading, hasMore, error, loadMore } = useInfiniteScroll(fetchPhotos)
  const observer = useRef()

  const lastPhotoRef = (node) => {
    if (loading) return
    if (observer.current) observer.current.disconnect()

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore()
      }
    })

    if (node) observer.current.observe(node)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Photo Gallery</h1>

      {error && (
        <div className="text-center text-red-600 mb-4">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            ref={index === photos.length - 1 ? lastPhotoRef : null}
          >
            <PhotoCard photo={photo} />
          </div>
        ))}
      </div>

      {loading && <LoadingSpinner />}

      {!hasMore && photos.length > 0 && (
        <p className="text-center text-gray-500 mt-8">No more photos to load.</p>
      )}
    </div>
  )
}