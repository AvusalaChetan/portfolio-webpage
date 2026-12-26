import {type ReactNode} from "react";

interface PropTypes {
  children: ReactNode;
  className?: string;
  id?: string;
}

const Section = ({children, className = "", id}: PropTypes) => {
  return (
    <section id={id} className={`${className}`}>
      {children}
    </section>
  );
};

export default Section;
