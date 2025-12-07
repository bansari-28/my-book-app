import React from 'react'
import useSWR from 'swr'
import Link from 'next/link'

const fetcher = url => fetch(url).then(r => r.json())

export default function BookCard({ workId }) {
  const { data, error } = useSWR(workId ? `https://openlibrary.org/works/${workId}.json` : null, fetcher)
  if (error) return <div>Error</div>
  if (!data) return <div>Loading...</div>

  const img = data.covers?.length ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : '/no-cover.png'
  return (
    <div className="card">
      <img onError={(e) => e.currentTarget.src = '/no-cover.png'} className="card-img-top" src={img} alt={data.title || ''} />
      <div className="card-body">
        <h5 className="card-title">{data.title || ''}</h5>
        <p className="card-text">{data.first_publish_year || 'N/A'}</p>
        <Link href={`/works/${workId}`}><a className="btn btn-sm btn-primary">Details</a></Link>
      </div>
    </div>
  )
}
