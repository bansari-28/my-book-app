import React, { useState } from 'react'
import useSWR from 'swr'
import { useRouter } from 'next/router'
import PageHeader from '@/components/PageHeader'
import Link from 'next/link'

const fetcher = (url) => fetch(url).then(r => r.json())

export default function Books() {
  const router = useRouter()
  const [page, setPage] = useState(1)

  const queryString = new URLSearchParams(router.query).toString()
  const url = `https://openlibrary.org/search.json?${queryString}&page=${page}&limit=10`
  const { data, error } = useSWR(queryString ? url : `https://openlibrary.org/search.json?author=Terry%20Pratchett&page=${page}&limit=10`, fetcher)

  if (error) return <div className="container py-4">Error loading books.</div>
  const docs = data?.docs || []

  return (
    <div className="container py-4">
      <PageHeader text="Search Results" subtext={queryString || 'Novels by Terry Pratchett'} />
      <table className="table mt-4">
        <thead><tr><th>Title</th><th>Author</th><th>First Published</th><th></th></tr></thead>
        <tbody>
          {docs.map(book => {
            const workKey = book.key || ''
            const workId = workKey.split('/').pop()
            return (
              <tr key={book.key || Math.random()}>
                <td>{book.title}</td>
                <td>{(book.author_name || []).join(', ')}</td>
                <td>{book.first_publish_year || 'N/A'}</td>
                <td><Link href={`/works/${workId}`}><a className="btn btn-sm btn-outline-primary">Details</a></Link></td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="d-flex gap-2">
        <button className="btn btn-secondary" onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
        <button className="btn btn-secondary" onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  )
}
