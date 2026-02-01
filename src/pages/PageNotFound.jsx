import { Link } from "react-router-dom";

export const PageNotFound = () => {
  return (
     <div className="notfound">
      <img
        src="https://illustrations.popsy.co/gray/error-404.svg"
        alt="Page Not Found"
        className="notfound-image"
      />

      <h1 className="notfound-title">404</h1>
      <p className="notfound-text">
        Oops! The page you are looking for does not exist.
      </p>

      <Link to="/" className="notfound-btn">
        Go Back Home
      </Link>
    </div>
  )
}
