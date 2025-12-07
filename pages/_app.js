import Navigation from "../components/Navigation";
import { Container } from "react-bootstrap";
import RouteGuard from "../components/RouteGuard";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Navigation />
      <Container className="mt-4">
        <RouteGuard>
          <Component {...pageProps} />
        </RouteGuard>
      </Container>
    </>
  );
}

export default MyApp;
