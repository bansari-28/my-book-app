import PageHeader from '@/components/PageHeader';
import BookDetails from '@/components/BookDetails';
import { Card } from 'react-bootstrap';

export default function About({ book }) {
  return (
    <>
      <PageHeader text="About the Developer - Bansari Amin" />

      <Card className="mb-3">
        <Card.Body>
          <p>
            Hello — I am Bansari Amin. I am computer programming student. This application demonstrates working with the Open Library Books API .
          </p>

          <p>
            The book shown below is "The Time Machine" by H. G. Wells — pulled from Open Library using the Work ID OL52267W.
          </p>
        </Card.Body>
      </Card>

      <BookDetails book={book} />
    </>
  );
}

export async function getStaticProps() {
  const WORK_ID = 'OL52267W';
  const res = await fetch(`https://openlibrary.org/works/${WORK_ID}.json`);
  const data = await res.json();

  return { props: { book: data } };
}
