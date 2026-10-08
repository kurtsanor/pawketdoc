export const Spinner = () => {
  return (
    <div
      className="
        h-6 w-6 aspect-square
        border-4 border-gray-300 border-t-accent
        rounded-full
        animate-spin
      "
      aria-label="Loading"
    />
  );
}