import React from "react";
import "./AuthLayout.css"; // Import the CSS

function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        {children}
      </div>
      <div className="auth-right">
        <img src="/right-column.png" alt="wave" />
      </div>
    </div>
  );
}

export default AuthLayout;
