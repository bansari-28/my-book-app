import React from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'

export default function Home() {
  const { register, handleSubmit, formState:{errors} } = useForm()
  const router = useRouter()

  function onSubmit(data) {
    const cleaned = Object.fromEntries(Object.entries(data).filter(([_,v]) => v !== ''))
    router.push({ pathname: '/books', query: cleaned })
  }

  return (
    <div className="container py-4">
      <div className="p-5 mb-4 bg-light rounded-3 text-center shadow-sm">
        <h1 className="display-5 fw-bold text-primary">Search for Books</h1>
        <p className="lead text-secondary mb-0">
          Browse the extensive collection of books available on openlibrary.org.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="row g-3 justify-content-center">
        <div className="col-md-5">
          <label className="form-label fw-semibold">Author</label>
          <input
            placeholder="Enter author"
            className={`form-control ${errors.author ? 'is-invalid' : ''}`}
            {...register('author', { required: true })}
          />
          {errors.author && <div className="invalid-feedback">Author is required.</div>}
        </div>

        <div className="col-md-5">
          <label className="form-label fw-semibold">Subject (contains)</label>
          <input placeholder="Enter subject keyword" className="form-control" {...register('subject')} />
        </div>

        <div className="col-md-5">
          <label className="form-label fw-semibold">Title</label>
          <input placeholder="Enter title" className="form-control" {...register('title')} />
        </div>

        <div className="col-md-5">
          <label className="form-label fw-semibold">First Published (Year)</label>
          <input placeholder="Enter published year" className="form-control" {...register('first_publish_year')} />
        </div>

        <div className="col-md-5">
          <label className="form-label fw-semibold">Language Code</label>
          <input placeholder="Enter language code (e.g. eng)" className="form-control" {...register('language')} />
        </div>

        <div className="col-12 text-center mt-3">
          <button type="submit" className="btn btn-primary btn-lg px-5">
            Search
          </button>
        </div>
      </form>
    </div>
  )
}
