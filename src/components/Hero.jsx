import "../styles/Hero.css";
import { useState, useEffect } from "react";

function Hero() {

  const images = [
    "/images/crane3.jpg",
    "/images/g4.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentImage((prev) =>
        prev === 1 ? 0 : 1
      );

    }, 4000);

    return () => clearInterval(interval);

  }, []);

  return (

    <section className="hero">

      <div
        className="hero-bg"
        style={{
          backgroundImage: `url(${images[currentImage]})`
        }}
      ></div>

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          WE LIFT <br />
          THE FUTURE
        </h1>

      </div>

    </section>

  );
}

export default Hero;