import React from "react";
import "./Main3.css";

function Main3() {
  return (
    <section className="main3">
      <div className="client-section">
        <h2>What our client say</h2>

        <div className="client-content">
          <div className="client-image">
            <img src="kokgirl.svg" alt="client" />
          </div>

          <div className="client-text">
            <span className="quote">❝</span>

            <p>
              Amet in elementum nulla scelerisque dui, egestas at. Elit
              consectetur turpis elementum amet vitae et etiam nec. Varius
              volutpat hac adipiscing tincidunt pretium.
            </p>

            <h4>Angel Paulina</h4>
          </div>
        </div>
      </div>

      <div className="download-section">
        <img style={{width:"300px"}} src="uchdona.svg" alt="ras" />

        <div className="download-text">
          <h2>Download app to enjoy more!</h2>

          <p>
            Amet in elementum nulla scelerisque dui, egestas at. Elit
            consectetur turpis elementum amet vitae et etiam nec. Varius
            volutpat hac adipiscing tincidunt pretium.
          </p>

          <div className="store-buttons">
            <img src="store.svg" alt="App Store" />

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Main3;
