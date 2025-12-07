import { useAtom } from "jotai";
import { favouritesAtom } from "@/lib/store";
import Link from "next/link";

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  // important — prevents "Nothing Here" from flashing
  if (!favouritesList) return null;

  return (
    <div className="container mt-4">
      <h1>Your Favourites</h1>

      {favouritesList.length === 0 ? (
        <p>Nothing Here</p>
      ) : (
        <ul>
          {favouritesList.map((id) => (
            <li key={id}>
              <Link href={`/book/${id}`}>{id}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
