import React from 'react'
import { useRouter } from 'next/router'
import useSWR from 'swr'
import BookDetails from '@/components/BookDetails'

const fetcher = (u) => fetch(u).then(r => r.json())

export default function WorkPage() {
  const router = useRouter()
  const { workId } = router.query
  const { data, error } = useSWR(workId ? `https://openlibrary.org/works/${workId}.json` : null, fetcher)

  if (!workId) return null
  if (error) return <div className="container py-4">Error loading work.</div>
  if (!data) return <div className="container py-4">Loading...</div>

  return (
    <div className="container py-4">
      <BookDetails book={data} workId={workId} />
    </div>
  )
}
