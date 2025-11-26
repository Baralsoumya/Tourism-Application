export default function Footer() {
  const iconStyle = {
    width: "30px",
    height: "30px",
    margin: "0 10px",
    cursor: "pointer",
    transition: "transform 0.3s, fill 0.3s",
    fill: "white",
  };

  const handleHover = (e) => {
    e.target.style.transform = "scale(1.2)";
    e.target.style.fill = "#FFD700"; // gold color on hover
  };

  const handleLeave = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.fill = "white";
  };

  return (
    <footer
      style={{
        background: "#222",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
        marginTop: "40px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h3 style={{ marginBottom: "10px", fontSize: "1.6rem" }}>Odisha Tourism</h3>
      <p style={{ marginBottom: "20px", fontSize: "1.1rem" }}>The Soul of Incredible India</p>

      {/* Social Media Icons */}
      <div style={{ marginBottom: "20px" }}>
        {/* Facebook */}
        <svg
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          style={iconStyle}
          viewBox="0 0 24 24"
        >
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.406.593 24 1.325 24H12v-9.294H9.293V11.12H12V8.413c0-2.682 1.638-4.14 4.033-4.14 1.148 0 2.137.085 2.425.123v2.814l-1.667.001c-1.307 0-1.558.621-1.558 1.53v2.01h3.115l-.406 3.586H15.233V24h7.442c.73 0 1.325-.593 1.325-1.326V1.326C24 .593 23.406 0 22.675 0z" />
        </svg>

        {/* Twitter */}
        <svg
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          style={iconStyle}
          viewBox="0 0 24 24"
        >
          <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195A4.916 4.916 0 0 0 16.616 3c-2.717 0-4.92 2.203-4.92 4.917 0 .385.044.76.127 1.122C7.728 8.803 4.1 6.88 1.671 3.886a4.822 4.822 0 0 0-.666 2.471c0 1.708.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.062c0 2.385 1.693 4.374 3.946 4.827a4.996 4.996 0 0 1-2.224.084c.626 1.956 2.444 3.379 4.6 3.419A9.867 9.867 0 0 1 0 19.54 13.924 13.924 0 0 0 7.548 21c9.142 0 14.307-7.721 13.995-14.646A9.936 9.936 0 0 0 24 4.557z" />
        </svg>

        {/* YouTube */}
        <svg
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          style={iconStyle}
          viewBox="0 0 24 24"
        >
          <path d="M23.498 6.186a2.978 2.978 0 0 0-2.094-2.1C19.2 3.5 12 3.5 12 3.5s-7.2 0-9.404.586a2.978 2.978 0 0 0-2.094 2.1A31.49 31.49 0 0 0 0 12a31.49 31.49 0 0 0 .502 5.814 2.978 2.978 0 0 0 2.094 2.1C4.8 20.5 12 20.5 12 20.5s7.2 0 9.404-.586a2.978 2.978 0 0 0 2.094-2.1A31.49 31.49 0 0 0 24 12a31.49 31.49 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      </div>

      <p style={{ fontSize: "0.9rem", marginTop: "10px" }}>
        © {new Date().getFullYear()} Odisha Tourism. All Rights Reserved.
      </p>
    </footer>
  );
}
