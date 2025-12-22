import React, { useState, useRef, useEffect } from "react";
import { MdLocationOn } from "react-icons/md";
import "./Header.css";

const Header = ({ onLoginClick, onSignupClick, userName  }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");

  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header_logo">Zamota</div>

      <div className="header_search">
        {/* LOCATION BLOCK */}
        <div
          className="location_wrapper"
          ref={dropdownRef}
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <span className="location_icon">
            <MdLocationOn />
          </span>
          <span
            className={`location_text ${
              !selectedLocation ? "placeholder" : ""
            }`}
          >
            {selectedLocation || "Select location"}
          </span>
          <span className="location_divider">|</span>

          {showDropdown && (
  <div className="location_dropdown">
    {["Gurgaon", "Delhi", "Noida"].map((city) => (
      <div
        key={city}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedLocation(city);
          setShowDropdown(false);
        }}
      >
        {city}
      </div>
    ))}
  </div>
)}

        </div>

        {/* SEARCH INPUT */}
        <input
          type="text"
          className="search_input"
          placeholder="Search for restaurants"
        />
      </div>

      <div className="header_auth">
    {userName ? (
        <span style={{ fontWeight: "bold", color: "#ff4d4d" }}>
            Welcome, {userName}
        </span>
    ) : (
        <>
            <button
                className="auth_login"
                onClick={onLoginClick}
            >
                LogIn
            </button>

            <button
                className="auth_signup"
                onClick={onSignupClick}
            >
                SignUp
            </button>
        </>
    )}
</div>

    </header>
  );
};

export default Header;
