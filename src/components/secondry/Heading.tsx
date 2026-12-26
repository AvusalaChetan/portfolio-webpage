interface HeadingProps {
  text: string;
  className?: string;
}

export const MainHeading = ({text, className = ""}: HeadingProps) => {
  return (
    <div className={`mb-4 ${className}`}>
      <h2 className="pb-2 text-xl font-semibold tracking-tight text-(--text) capitalize">
        {text}
      </h2>
      <hr className="border-(--border)" />
    </div>
  );
};

export const SubHeading = ({text, className = ""}: HeadingProps) => {
  return (
    <div className={`${className}`}>
      <h3 className="pb-2 text-base font-medium tracking-tight text-(--text) capitalize">
        {text}
      </h3>
    </div>
  );
};
