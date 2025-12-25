import React from "react";

type Props = { children: React.ReactNode };

const Banner: React.FC<Props> = ({ children }) => {
  return (
    <section className="container my-4">
      <div className="p-4 rounded bg-light border">
        {children}
      </div>
    </section>
  );
};

export default Banner;
