// Grey profile placeholder used until the user adds a photo
export default function Silhouette() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#c9d6dd" />
      <circle cx="32" cy="25" r="11" fill="#fff" />
      <path d="M10 64c2-17 12-22 22-22s20 5 22 22z" fill="#fff" />
    </svg>
  );
}
