/**
 * A React component that renders an exclamation icon using SVG.
 * @returns the SVG representation of an exclamation icon.
 */
const ExclamationIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" fill="black" />
      <path d="M12 7V13" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" fill="white" />
    </svg>
  );
};

export default ExclamationIcon;
