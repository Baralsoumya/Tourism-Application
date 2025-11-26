import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Inline keyframes for animation */}
      <style>
        {`
          @keyframes floatText {
            0% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0); }
          }
        `}
      </style>

      <nav
        style={{
          width: "100%",
          padding: "16px 40px",
          background: "#B8E3E9",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 999,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          fontFamily: "Poppins, sans-serif",
          overflow: "visible",
        }}
      >
        <h2
          style={{
            margin: 0,
            paddingRight: 20,
            fontSize: "1.6rem",
            color: "#2E6F40",
            fontWeight: 700,
            animation: "floatText 3s ease-in-out infinite",
            textShadow: "0 0 8px rgba(0, 0, 0, 0.08)",
          }}
        >
          ODISHA TOURISM
        </h2>

        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "30px",
            margin: 0,
            padding: 0,
            fontSize: "1.1rem",
            alignItems: "center",
          }}
        >
          <li>
            <a href="/" style={{ textDecoration: "none", color: "#333" }}>
              Home
            </a>
          </li>

          {/* Dropdown */}
          <li style={{ position: "relative" }}>
            <span
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              style={{ cursor: "pointer", color: "#333" }}
            >
              Destinations ▾
            </span>

            {open && (
              <div
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                style={{
                  position: "absolute",
                  top: "25px",
                  left: 0,
                  background: "white",
                  padding: "15px 20px",
                  borderRadius: "8px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                }}
              >
                <p>
                  <a
                    href="#konark"
                    style={{ color: "#333", textDecoration: "none" }}
                  >
                    Konark
                  </a>
                </p>
                <p>
                  <a
                    href="#puri"
                    style={{ color: "#333", textDecoration: "none" }}
                  >
                    Puri
                  </a>
                </p>
                <p>
                  <a
                    href="#chilika"
                    style={{ color: "#333", textDecoration: "none" }}
                  >
                    Chilika
                  </a>
                </p>
                <p>
                  <a
                    href="#bbsr"
                    style={{ color: "#333", textDecoration: "none" }}
                  >
                    Bhubaneswar
                  </a>
                </p>
              </div>
            )}
          </li>

          <li>
            <a href="#festivals" style={{ textDecoration: "none", color: "#333" }}>
              Festivals
            </a>
          </li>
          <li>
            <a href="#gallery" style={{ textDecoration: "none", color: "#333" }}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#contact" style={{ textDecoration: "none", color: "#333" }}>
              Contact
            </a>
          </li>
          <li>
            <a href="#food" style={{ textDecoration: "none", color: "#333" }}>
              Food
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
