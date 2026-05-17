const Button = ({ children, className = "", ...props }) => {
  return (
    <button
      type="button"
      className={`rounded-full border border-[#8db649] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#dce7c4] transition hover:bg-[#8db649] hover:text-black ${className}`}
      {...props}
    >
      {children}
    </button> 
  );
};

export default Button;