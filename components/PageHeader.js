import React, { useState, useEffect } from 'react'
import { useAtom } from 'jotai'
import { favouritesAtom } from '@/lib/store'
import Link from 'next/link'

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom)
  const [showAdded, setShowAdded] = useState(false)

  useEffect(() => {
    setShowAdded(favouritesList.includes(workId))
  }, [favouritesList, workId])

  function favouritesClicked() {
    if (showAdded) {
      setFavouritesList(current => current.filter(fav => fav !== workId))
      setShowAdded(false)
    } else {
      setFavouritesList(current => [...current, workId])
      setShowAdded(true)
    }
  }

  const title = book.title || ''
  const firstPublished = book.first_publish_date || book.first_publish_year || 'N/A'
  const covers = book.covers || []
  const imgSrc = covers.length ? `https://covers.openlibrary.org/b/id/${covers[0]}-L.jpg` : '/no-cover.png'

  return (
    <div className="row">
      <div className="col-lg-4">
        <img onError={(e) => e.currentTarget.src = '/no-cover.png'} className="img-fluid rounded" src={imgSrc} alt={title} />
      </div>
      <div className="col-lg-8">
        <h2>{title}</h2>
        <p><strong>Description:</strong> {typeof book.description === 'string' ? book.description : (book.description?.value || 'N/A')}</p>
        <p><strong>First Published:</strong> {firstPublished}</p>
        <p>
          <Link href="/"><a className="btn btn-outline-secondary me-2">Back to Search</a></Link>
          {showFavouriteBtn && (
            <button className={`btn ${showAdded ? 'btn-primary' : 'btn-outline-primary'}`} onClick={favouritesClicked}>
              {showAdded ? '✓ Favourite (added)' : '+ Favourite'}
            </button>
          )}
        </p>
      </div>
    </div>
  )
}
