// Navbar.jsx
export default function Navbar({ user, navOpen, toggleMenu }) {
  const isEmployer = user && user.role === "employer";

  return (
    <header>
      <div className="logo">
        <a href="/">InternSpot</a>
      </div>

      <nav id="navLinks" className={navOpen ? "active" : ""}>
        {user ? (
          isEmployer ? (
            <>
              <a href="/">Home</a>
              <a href="/post-job">Post Job</a>
              <a href="/manage-applications">Manage Applications</a>
              <a href="/logout">Logout</a>
            </>
          ) : (
            <>
              <a href="/">Home</a>
              <a href="/applied-jobs">Applied Jobs</a>
              <a href="/jobs">Opportunities</a>
              <a href="/logout">Logout</a>
            </>
          )
        ) : (
          <>
            <a href="/">Home</a>
            <a href="/jobs">Opportunities</a>
            <a href="/login" className="login">Log In</a>
            <a href="/signup" className="sign-up">Sign Up</a>
          </>
        )}
      </nav>

      <div
        className="hamburger"
        aria-expanded={navOpen}
        onClick={toggleMenu}
      >
        <div></div>
        <div></div>
        <div></div>
      </div>
    </header>
  );
}
