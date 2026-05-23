
import React from "react";

function Main() {
  const cards = [
    {
      img: "rasm1.svg",
      title: "Receive",
    },
    {
      img: "rasm2.svg",
      title: "Send",
    },
    {
      img: "rasm3.svg",
      title: "Buy",
    },
    {
      img: "rasm1.svg",
      title: "Receive",
    },
    {
      img: "rasm2.svg",
      title: "Send",
    },
    {
      img: "rasm3.svg",
      title: "Buy",
    },
  ];

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        padding: "80px",
      }}
    >
      <h2
        style={{
          fontSize: "50px",
          width: "500px",
          color: "#2d014d",
          lineHeight: "70px",
          marginBottom: "70px",
        }}
      >
        What we do to help our customers in digital era.
      </h2>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "30px",
        }}
      >
        {cards.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              padding: "40px",
              boxShadow: "0px 5px 15px rgba(0,0,0,0.05)",
            }}
          >
            <img
              style={{
                width: "140px",
                marginBottom: "30px",
              }}
              src={item.img}
              alt="image"
            />

            <h3
              style={{
                fontSize: "28px",
                color: "#1f1235",
                marginBottom: "20px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: "18px",
                color: "#6d6d6d",
                lineHeight: "32px",
                marginBottom: "30px",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <a
              href="#"
              style={{
                textDecoration: "none",
                color: "#52cbfbff",
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              Learn more →
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Main;
