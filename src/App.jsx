import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Journal from "./components/Journal/Journal";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Journal />
      </main>
    </>
  );
}

export default App;
