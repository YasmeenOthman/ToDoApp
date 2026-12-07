import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFoundPage = () => {
  return (
    <main className="notfound">
      <div className="notfound__card">
        <p className="notfound__code" aria-hidden="true">
          404
        </p>
        <h1 className="notfound__title">Page not found</h1>
        <p className="notfound__text">
          The page you’re looking for doesn’t exist or may have moved. Check the
          address, or head back and keep planning your day.
        </p>
        <Link to="/" className="notfound__btn">
          Back to homepage
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
