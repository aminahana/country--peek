import { Link } from "react-router-dom";
import "../styles/App.css";

function NotFound() {
  return (
    <div className="not-found">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="not-found__link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
