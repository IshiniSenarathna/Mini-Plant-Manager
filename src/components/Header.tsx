import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white border-bottom shadow-sm">
      <div className="container py-3 d-flex justify-content-center">
        <h1 className="h3 mb-0 text-success">
          {/* emoji + text in same heading, centered */}
          <span className="me-2">🌿</span>
          Mini Plant Manager
        </h1>
      </div>
    </header>
  );
};

export default Header;
