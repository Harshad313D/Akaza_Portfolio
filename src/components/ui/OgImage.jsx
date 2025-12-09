import React from "react";

export default function OGImage() {
  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(/my-bg.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1
        style={{
          fontSize: "80px",
          color: "white",
          fontWeight: "bold",
          textShadow: "0 4px 15px rgba(0,0,0,0.6)",
        }}
      >
        My Custom OG Image
      </h1>
    </div>
  );
}
