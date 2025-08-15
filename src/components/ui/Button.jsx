export default function Button({
  children,
  onClick,
  type = "button",
  disabled,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-2 rounded-lg border shadow-sm hover:shadow-lg transition ${
        disabled ? "opacity-50 cursor-not-allowed" : "hover:shadow"
      }`}
    >
      {children}
    </button>
  );
}
