const baseClasses =
  "inline-flex items-center justify-center uppercase px-10 py-3 text-base font-oswald shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ";

export default function PrimaryButton({
  children,
  className = "",
  isLoading = false,
  ...props
}) {
  return (
    <button
      type="button"
      className={`${baseClasses} ${
        props.disabled
          ? "bg-slate-600 text-slate-300 cursor-not-allowed opacity-60"
          : "bg-[#d29b37] text-white hover:bg-yellow-400 focus-visible:outline-yellow-300"
      } ${className}`}
      {...props}
    >
      {isLoading ? "Processing..." : children}
    </button>
  );
}
