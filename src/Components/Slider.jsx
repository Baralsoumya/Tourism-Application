import { useState, useEffect } from "react";

export default function Slider() {
  const images = [
    "/images/Odisha-banner-1.jpg",
    "/images/Odisha-banner-2.jpg",
    "/images/Odisha-banner-3.jpg",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "70vh",
        marginTop: "35px",
        alignItems: "center",
        justifyContent: "center",
        gap: "40px",
        padding: "0 40px",
      }}
    >
      {/* LEFT TEXT */}
      <div
        style={{
          width: "50%",
          animation: "textFadeUp 1.2s ease forwards",
          opacity: 0,
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            fontWeight: "800",
            lineHeight: "1.2",
            // background: "linear-gradient(90deg, #0EA5E9, #1D4ED8)",
            WebkitBackgroundClip: "text",
            color: "#2E6F40",
            marginBottom: "20px",
          }}
        >
          Explore Odisha’s Timeless Heritage
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#4B5563",
            lineHeight: "1.8",
            letterSpacing: "0.4px",
            animation: "fadeInSlow 1.8s ease forwards",
            opacity: 0,
          }}
        >
          From the majestic Sun Temple of Konark to the spiritual aura of
          Jagannath Temple, Odisha offers a rich blend of art, culture, history
          and breathtaking landscapes.
        </p>
      </div>

      {/* RIGHT IMAGE SLIDER */}
      <div
        style={{
          width: "40%",
          height: "70%",
          borderRadius: "20%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #E1F8FF, #FFF4E6)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
          padding: "0",
          position: "relative",
          marginRight: "60px",
          animation: "zoomIn 1s ease forwards",
          opacity: 0,
        }}
      >
        <img
          key={index}
          src={images[index]}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            animation: "fadeSlide 1.2s ease forwards",
          }}
        />
      </div>

      <style>
        {`
        /* Text fade up */
        @keyframes textFadeUp {
          0% { opacity: 0; transform: translateY(25px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* Slower paragraph reveal */
        @keyframes fadeInSlow {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        /* Slider image change animation */
        @keyframes fadeSlide {
          0% { opacity: 0; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }

        /* Card zoom entrance */
        @keyframes zoomIn {
          0% { opacity: 0; transform: scale(0.92); }
          100% { opacity: 1; transform: scale(1); }
        }
        `}
      </style>
    </div>
  );
}
