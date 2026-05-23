import React from "react";
import "./Header.css";

function Header() {
  return (
    <header
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#eef5fb",
        padding: "40px 80px",
      }}
    >
      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            color: "#52cbfbff",
            textTransform: "uppercase",
          }}
        >
          Logo
        </h1>

        <div style={{ display: "flex", gap: "40px" }}>
          <a
            className="children"
            style={{
              textDecoration: "none",
              color: "#52cbfbff",
              fontSize: "18px",
            }}
            href="#"
          >
            Home
          </a>

          <a
            className="children"
            style={{
              textDecoration: "none",
              color: "black",
              fontSize: "18px",
            }}
            href="#"
          >
            About
          </a>

          <a
            className="children"
            style={{
              textDecoration: "none",
              color: "black",
              fontSize: "18px",
            }}
            href="#"
          >
            Contact Us
          </a>
        </div>
      </section>

      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "100px",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "65px",
              width: "600px",
              lineHeight: "90px",
              color: "#2d014d",
              fontWeight: "500",
            }}
          >
            New <span style={{ color: "#ff2b7a" }}>E-commerce App</span> best
            for You
          </h2>

          <p
            style={{
              fontSize: "22px",
              width: "600px",
              lineHeight: "40px",
              color: "#3b2352",
              marginTop: "20px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet sed
            vulputate vitae velit dictum cursus amet. Turpis donec ut velit
            quis. Cursus commodo, eget urna, sapien amet.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "40px",
            }}
          >
            <img
              style={{ width: "180px", cursor: "pointer" }}
              src="google-play.svg"
              alt="google play"
            />

            <img
              style={{ width: "180px", cursor: "pointer" }}
              src="google-play.svg"
              alt="google play"
            />
          </div>
        </div>

        <div>
          <img
            style={{
              width: "500px",
            }}
            src="phones.svg"
            alt="phone"
          />
        </div>
      </section>
    </header>
  );
}

export default Header;
