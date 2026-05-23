
import React from "react";

function Main2() {
  const data = [
    {
      icon: "👤",
      title: "Create an account",
    },
    {
      icon: "🛡️",
      title: "Get authorization",
    },
    {
      icon: "😊",
      title: "Enjoy the app",
    },
  ];

  return (
    <section
      style={{
        width: "100%",
        minHeight: "400px",
        backgroundColor: "#eef5fb",
        padding: "80px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#52cbfbff",
          fontSize: "35px",
          marginBottom: "80px",
        }}
      >
        How it works
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {data.map((item, index) => (
          <div
            key={index}
            style={{
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "60px",
                color: "#ff8b38",
                marginBottom: "20px",
              }}
            >
              {item.icon}
            </div>

            <h3
              style={{
                fontSize: "24px",
                color: "#1f1235",
                marginBottom: "10px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: "17px",
                color: "#555",
                width: "250px",
                lineHeight: "28px",
              }}
            >
              Lorem ipsum dolor sit amet, consecteteu.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Main2;