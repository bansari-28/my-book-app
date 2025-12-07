// my-app/lib/authenticate.js
// Client-side helpers for JWT handling and authentication requests.

const TOKEN_KEY = "token";

/**
 * Save token to localStorage
 * @param {string} token
 */
export function setToken(token) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Return token string or null
 * @returns {string|null}
 */
export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Remove token from localStorage
 */
export function removeToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Decode a JWT without external libraries.
 * Returns payload object or null if invalid.
 */
function decodeJwt(token) {
  try {
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    // Base64url -> Base64
    const payload = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    // Pad if needed
    const pad = payload.length % 4;
    const padded = pad ? payload + "=".repeat(4 - pad) : payload;

    // atob is available in browser
    const json = decodeURIComponent(
      Array.prototype.map
        .call(atob(padded), (c) => {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );

    return JSON.parse(json);
  } catch (err) {
    console.error("Failed to decode token", err);
    return null;
  }
}

/**
 * Return parsed token payload (or null)
 */
export function readToken() {
  const token = getToken();
  return decodeJwt(token);
}

/**
 * Return true if user is authenticated (token exists and not expired if exp present)
 */
export function isAuthenticated() {
  const payload = readToken();
  if (!payload) return false;
  if (payload.exp) {
    const now = Math.floor(Date.now() / 1000);
    return payload.exp > now;
  }
  return true;
}

/**
 * Authenticate user (login).
 * If successful stores token via setToken() and returns the JSON response.
 * Throws an error (string or object) when login fails.
 *
 * @param {string} userName
 * @param {string} password
 * @returns {Promise<object>} response JSON (message + token)
 */
export async function authenticateUser(userName, password) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/login`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password })
    });

    const data = await res.json();

    if (res.status === 200 || res.ok) {
      // store token
      if (data.token) {
        setToken(data.token);
      }
      return data;
    } else {
      // server returned error message
      throw data?.message || `Login failed (status ${res.status})`;
    }
  } catch (err) {
    throw err?.toString ? err.toString() : err;
  }
}

/**
 * Register a new user.
 * If successful (status 200) returns true.
 * Does NOT set token.
 *
 * @param {string} userName
 * @param {string} password
 * @param {string} password2
 * @returns {Promise<boolean>}
 */
export async function registerUser(userName, password, password2) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/register`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password, password2 })
    });

    const data = await res.json();
    if (res.status === 200 || res.ok) {
      return true;
    } else {
      throw data?.message || `Registration failed (status ${res.status})`;
    }
  } catch (err) {
    throw err?.toString ? err.toString() : err;
  }
}
