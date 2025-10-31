import { useState, useEffect } from 'react'

export default function useInfiniteScroll(fetchFn) {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState(null)

  const loadMore = async () => {
    if (loading || !hasMore) return
    setLoading(true)
    setError(null)

    try {
      const newData = await fetchFn(page)
      if (newData.length === 0) {
        setHasMore(false)
      } else {
        setData(prev => [...prev, ...newData])
        setPage(prev => prev + 1)
      }
    } catch (err) {
      setError('Failed to load photos. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMore()
  }, [])

  return { data, loading, hasMore, error, loadMore }
}