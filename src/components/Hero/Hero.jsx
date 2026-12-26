import "./Hero.scss";
import Cube from "../Cube/Cube";

const decorations = [
  {
    id: "primary",
    size: 260,
    startColor: "#a065aa",
    endColor: "#4f72b8",
    duration: 6,
    distance: 18,
    delay: -2,
    top: "14%",
    right: "14%",
    opacity: 0.7,
  },
  {
    id: "upper-center",
    size: 64,
    startColor: "#faa634",
    endColor: "#ee4d7a",
    duration: 5,
    distance: 10,
    delay: -1,
    top: "10%",
    right: "36%",
    opacity: 0.35,
  },
  {
    id: "upper-right",
    size: 96,
    startColor: "#6abb81",
    endColor: "#bdce30",
    duration: 7,
    distance: 14,
    delay: -3,
    top: "8%",
    right: "4%",
    opacity: 0.65,
  },
  {
    id: "lower-center",
    size: 84,
    startColor: "#0099ae",
    endColor: "#00b29a",
    duration: 5,
    distance: 12,
    delay: -2,
    top: "66%",
    right: "36%",
    opacity: 0.35,
  },
  {
    id: "lower-right",
    size: 108,
    startColor: "#4f72b8",
    endColor: "#00b29a",
    duration: 8,
    distance: 16,
    delay: -4,
    top: "68%",
    right: "8%",
    opacity: 0.5,
  },
];    


function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <h1 className="hero__title">MaruKaizen.dev</h1>
        <p className="hero__subtitle">Welcome to my digital playground.</p>
        <p className="hero__motto">Curiosity, courage, and a little chaos.</p>
      </div>
        {decorations.map((decoration) => {
          const { id, top, right, opacity, ...cubeProps } = decoration;
          return (
            <div
              key={id}
              className="hero__decoration"
              aria-hidden="true"
              style={{ top, right, opacity }}
            >
              <Cube {...cubeProps} floating />
            </div>
          );
        })}
    </section>
  );
}

export default Hero;
