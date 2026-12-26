interface DividerProps {
  className?: string;
}

const Divider = ({className = ""}: DividerProps) => {
  return (
    <div
      aria-hidden="true"
      className={`hatch-divider w-full ${className}`}
    />
  );
};

export default Divider;
