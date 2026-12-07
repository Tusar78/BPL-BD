import axios from "axios";
import "./App.css";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Players from "./Components/Players/Players";
import { Suspense, useState } from "react";
import Footer from "./Components/Footer/Footer";
import { Toaster } from "sonner";

const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Fixture",
    path: "/fixture",
  },
  {
    id: 3,
    name: "Teams",
    path: "/teams",
  },
  {
    id: 4,
    name: "Schedules",
    path: "/schedules",
  },
];

const App = () => {
  const [playersJSON] = useState(() => axios.get("players.json"));
  const [coin, setCoin] = useState(950);

  return (
    <div>
      {/* Add Toaster once at the top level */}
      <Toaster position="top-right" closeButton richColors />
      <Navbar coin={coin} navItems={navItems} />
      <Hero />
      <Suspense
        fallback={<span className="loading loading-bars loading-lg"></span>}
      >
        <Players setCoin={setCoin} coin={coin} playersJSON={playersJSON} />
      </Suspense>
      <Footer navItems={navItems} />
    </div>
  );
};

export default App;
