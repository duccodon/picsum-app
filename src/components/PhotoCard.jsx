import { Link } from 'react-router-dom'

export default function PhotoCard({ photo }) {
  const thumbnail = `https://picsum.photos/id/${photo.id}/300/200`

  return (
    <Link
      to={`/photos/${photo.id}`}
      className="block group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white"
    >
      <div className="aspect-w-3 aspect-h-2">
        <img
          src={thumbnail}
          alt={photo.author}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-gray-900 truncate">{photo.author}</p>
      </div>
    </Link>
  )
}