import { useState, useEffect } from 'react'

function useFetch(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const optionsString = JSON.stringify(options)

  useEffect(() => {
    if (!url) { setLoading(false); return }
    let cancelled = false

    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(url, options)
        if (!response.ok) throw new Error(`API error: ${response.status}`)
        const json = await response.json()
        if (!cancelled) setData(json)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchData()
    return () => { cancelled = true }
  }, [url, optionsString])

  return { data, loading, error }
}

export default useFetch