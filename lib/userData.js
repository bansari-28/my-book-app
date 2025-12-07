// my-app/lib/userData.js
// Functions to call protected routes on the User API.
// All functions return JSON data when successful (status 200), or [] on failure (as per assignment).

import { getToken } from "./authenticate";

/**
 * Helper to build Authorization header.
 */
function authHeader() {
  const token = getToken();
  return token ? { Authorization: `JWT ${token}` } : {};
}

/**
 * GET /favourites
 * @returns {Promise<Array>} favourites array or [] on error
 */
export async function getFavourites() {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/favourites`;
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...authHeader()
      }
    });

    if (res.status === 200 || res.ok) {
      return await res.json();
    }
    return [];
  } catch (err) {
    console.error("getFavourites error:", err);
    return [];
  }
}

/**
 * PUT /favourites/:id
 * Adds id to favourites. Returns favourites array or [] on error.
 * @param {string} id
 */
export async function addToFavourites(id) {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/favourites/${encodeURIComponent(
      id
    )}`;
    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...authHeader()
      }
    });

    if (res.status === 200 || res.ok) {
      return await res.json();
    }
    return [];
  } catch (err) {
    console.error("addToFavourites error:", err);
    return [];
  }
}

/**
 * DELETE /favourites/:id
 * Removes id from favourites. Returns favourites array or [] on error.
 * @param {string} id
 */
export async function removeFromFavourites(id) {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/favourites/${encodeURIComponent(
      id
    )}`;
    const res = await fetch(url, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...authHeader()
      }
    });

    if (res.status === 200 || res.ok) {
      return await res.json();
    }
    return [];
  } catch (err) {
    console.error("removeFromFavourites error:", err);
    return [];
  }
}
