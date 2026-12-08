import { Link } from "react-router";

// Creates notfoundpage
function NotFoundPage() {
  return (
    // Container
    <div className="text-center mt-20 text-gray-900 dark:text-white">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-3">
        Page Not Found
      </h1>
    {/* Subtitle */}
      <p className="mb-4">
        Page does not exist
      </p>
    {/* Back to homepage link */}
      <Link to="/" className="text-blue-600 underline">
        Back
      </Link>

    </div>
  );
}
// Exports notfoundpage
export default NotFoundPage;
