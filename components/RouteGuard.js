import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { isAuthenticated } from "../lib/authenticate";
import { useAtom } from "jotai";
import { favouritesAtom } from "../lib/store";  // FIXED
import { getFavourites } from "../lib/userData";

export default function RouteGuard(props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  const [, setFavouritesList] = useAtom(favouritesAtom);

  async function updateAtom() {
    setFavouritesList(await getFavourites());
  }

  const PUBLIC_PATHS = ["/login", "/register", "/about"];

  function authCheck(url) {
    const path = url.split("?")[0];

    if (!isAuthenticated() && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      router.push("/login");
    } else {
      setAuthorized(true);
    }
  }

  useEffect(() => {
    updateAtom();
    authCheck(router.asPath);

    router.events.on("routeChangeComplete", authCheck);
    return () => router.events.off("routeChangeComplete", authCheck);
  }, []);

  return authorized ? props.children : null;
}
