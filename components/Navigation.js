import Link from "next/link";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { useRouter } from "next/router";
import { isAuthenticated, readToken, removeToken } from "../lib/authenticate";

export default function Navigation() {
  const router = useRouter();
  const token = readToken();

  function logout() {
    removeToken();
    router.push("/login");
  }

  return (
    <Navbar
      expand="lg"
      style={{
        background: "linear-gradient(to bottom, #2f3542, #1e272e)",
        padding: "15px 0",
      }}
      variant="dark"
    >
      <Container>
        {/* STUDENT NAME - LEFT */}
        <Navbar.Brand
          style={{
            fontSize: "1.4rem",
            fontWeight: "600",
            color: "#ffffff",
          }}
          href="/"
        >
          Student Name
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          {/* LEFT / MIDDLE LINKS */}
          <Nav className="me-auto">
            <Link
              href="/about"
              className="nav-link"
              style={{ color: "#dfe4ea", marginLeft: "10px" }}
            >
              About
            </Link>
          </Nav>

          {/* RIGHT SIDE LINKS */}
          <Nav>
            {!isAuthenticated() && (
              <Link
                href="/register"
                className="nav-link"
                style={{ color: "#dfe4ea", fontWeight: "500" }}
              >
                Register
              </Link>
            )}

            {isAuthenticated() && (
              <NavDropdown
                title={token.userName}
                id="user-dropdown"
                menuVariant="dark"
              >
                <Link href="/favourites" className="dropdown-item">
                  Favourites
                </Link>

                <NavDropdown.Divider />

                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
