// Creates homepage
function HomePage() {
  return (
    // Container
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-900 dark:text-white">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-3">
        Notes
      </h1>
      {/* Subtitle */}
      <p className="text-gray-500 dark:text-gray-400">
        Select or create a note
      </p>

    </div>
  );
}
// Exports homepage
export default HomePage;
