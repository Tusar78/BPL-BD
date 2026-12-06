import axios from "axios";
import "./App.css";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Players from "./Components/Players/Players";
import { Suspense } from "react";

const App = () => {
  const playersJSON = axios.get("players.json");

  return (
    <div>
      <Navbar />
      <Hero />
      <Suspense
        fallback={<span className="loading loading-bars loading-lg"></span>}
      >
        <Players playersJSON={playersJSON} />
      </Suspense>
    </div>
  );
};

export default App;
