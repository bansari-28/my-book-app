// components/BookDetails.js
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/lib/store";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";
import { Card, Button } from "react-bootstrap";

export default function BookDetails({ bookData }) {
  const { workId, title, description, coverImage } = bookData;

  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  // update button state whenever favouritesList changes
  useEffect(() => {
    setShowAdded(favouritesList?.includes(workId));
  }, [favouritesList, workId]);

  // main handler for favourites button
  async function favouritesClicked() {
    let result;

    if (showAdded) {
      // remove favourite
      result = await removeFromFavourites(workId);
    } else {
      // add favourite
      result = await addToFavourites(workId);
    }

    // update global atom
    setFavouritesList(result);
  }

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>

        <Button variant={showAdded ? "danger" : "success"} onClick={favouritesClicked}>
          {showAdded ? "Remove Favourite" : "Add Favourite"}
        </Button>
      </Card.Body>
    </Card>
  );
}
